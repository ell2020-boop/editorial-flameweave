import * as THREE from 'three';

let cachedIsSoftwareWebGL: boolean | null = null;

/**
 * Detect software WebGL rasterizers (SwiftShader, llvmpipe, WARP) from the
 * actual renderer string — cached after the first probe so mounting multiple
 * 3D scenes never creates redundant WebGL contexts.
 */
export function detectSoftwareWebGL(): boolean {
  if (cachedIsSoftwareWebGL !== null) return cachedIsSoftwareWebGL;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2', { powerPreference: 'default' }) ||
      canvas.getContext('webgl', { powerPreference: 'default' });
    if (!gl) {
      cachedIsSoftwareWebGL = false;
      return false;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedIsSoftwareWebGL = /SwiftShader|llvmpipe|softpipe|Basic Render/i.test(gpu);
    return cachedIsSoftwareWebGL;
  } catch {
    cachedIsSoftwareWebGL = false;
    return false;
  }
}

/**
 * Create a safe software-WebGL-aware loop scheduler. On GPUs it uses standard
 * requestAnimationFrame; on software WebGL it waits briefly for GPU commands to
 * finish via fenceSync (with a retry cap so drivers can never hang) and pauses
 * 80ms so the main thread and browser UI stay snappy.
 */
export function createFrameScheduler(
  renderer: THREE.WebGLRenderer,
  isSoftwareGl: boolean,
) {
  let active = true;
  let rafId = 0;
  let timerId = 0;

  const scheduleNext = (cb: () => void) => {
    if (!active) return;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    if (timerId) {
      window.clearTimeout(timerId);
      timerId = 0;
    }
    if (!isSoftwareGl) {
      rafId = window.requestAnimationFrame(cb);
      return;
    }

    const gl = renderer.getContext() as WebGL2RenderingContext;
    const canFence = typeof gl.fenceSync === 'function';
    if (!canFence) {
      timerId = window.setTimeout(cb, 90);
      return;
    }

    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    let polls = 0;
    const maxPolls = 4;
    const poll = () => {
      if (!active) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      polls += 1;
      const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (state === gl.UNSIGNALED && polls < maxPolls) {
        timerId = window.setTimeout(poll, 6);
      } else {
        if (sync) gl.deleteSync(sync);
        timerId = window.setTimeout(cb, 34);
      }
    };
    timerId = window.setTimeout(poll, 6);
  };

  const stop = () => {
    active = false;
    if (rafId) window.cancelAnimationFrame(rafId);
    if (timerId) window.clearTimeout(timerId);
    rafId = 0;
    timerId = 0;
  };

  return { scheduleNext, stop };
}

/**
 * Create a low-pass filtered frame-delta clock so rotations, particle drifts,
 * and scroll-linked camera dollies glide smoothly even across frame-time spikes.
 */
export function createSmoothClock(maxRawDelta = 0.033) {
  let lastTime = performance.now();
  let smoothedDelta = 1 / 60;

  return {
    reset() {
      lastTime = performance.now();
    },
    tick(): number {
      const now = performance.now();
      const raw = Math.min(maxRawDelta, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      smoothedDelta += (raw - smoothedDelta) * 0.25;
      return smoothedDelta;
    },
  };
}

/**
 * Recursively dispose geometries and materials across a Three.js Object3D tree.
 */
export function disposeObjectTree(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const anyObj = obj as {
      geometry?: THREE.BufferGeometry;
      material?: THREE.Material | THREE.Material[];
    };
    if (anyObj.geometry) {
      anyObj.geometry.dispose();
    }
    if (anyObj.material) {
      if (Array.isArray(anyObj.material)) {
        anyObj.material.forEach((m) => m.dispose());
      } else {
        anyObj.material.dispose();
      }
    }
  });
}

/**
 * Generate a soft circular glowing sprite DataTexture/CanvasTexture procedurally.
 */
export function createGlowPointTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 248, 232, 1)');
    grad.addColorStop(0.22, 'rgba(244, 195, 132, 0.92)');
    grad.addColorStop(0.55, 'rgba(232, 168, 97, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
