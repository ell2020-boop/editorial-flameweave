import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createFrameScheduler,
  detectSoftwareWebGL,
  disposeObjectTree,
} from '../utils/webgl';

interface OrbSceneProps {
  progressRef: React.MutableRefObject<number>;
}

const MORPH_VERTEX_SHADER = `
  attribute vec3 aPosB;
  attribute vec3 aPosC;
  attribute float aSeed;
  uniform float uProgress;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vEnergy;
  varying float vSeed;
  varying float vEmber;

  void main() {
    float p = clamp(uProgress, 0.0, 1.0);
    // Smooth two-stage morph: 0.0 -> 0.5 (Sphere to Torus), 0.5 -> 1.0 (Torus to Portal Vortex)
    float t1 = smoothstep(0.08, 0.46, p);
    float t2 = smoothstep(0.54, 0.92, p);

    vec3 blended = mix(position, aPosB, t1);
    blended = mix(blended, aPosC, t2);

    // Subtle breathing organic pulse
    float breathe = 1.0 + 0.045 * sin(uTime * 1.45 + aSeed * 12.0);
    blended *= breathe;

    // Gentle swirl displacement during morph transitions
    float swirl = (sin(t1 * 3.14159) + sin(t2 * 3.14159)) * 0.35;
    float angle = swirl * (aSeed - 0.5) * 2.2;
    float s = sin(angle);
    float c = cos(angle);
    blended.xz = mat2(c, -s, s, c) * blended.xz;

    vec4 mvPos = modelViewMatrix * vec4(blended, 1.0);
    gl_Position = projectionMatrix * mvPos;

    // Two-tier sizing: dense pinpoint gold dust + glowing hero embers cuts overdraw dramatically
    float isEmber = step(0.89, aSeed);
    float depthScale = 7.4 / max(1.8, -mvPos.z);
    float basePx = mix(1.05 + aSeed * 1.05, 2.75 + aSeed * 1.45, isEmber) * (1.0 + swirl * 0.35);
    gl_PointSize = clamp(basePx * uPixelRatio * depthScale, 1.1, mix(3.2, 7.0, isEmber));

    vEnergy = 0.6 + 0.4 * sin(uTime * (1.25 + aSeed * 2.15) + aSeed * 29.0);
    vSeed = aSeed;
    vEmber = isEmber;
  }
`;

const MORPH_FRAGMENT_SHADER = `
  uniform vec3 uAmber;
  uniform vec3 uHot;
  uniform vec3 uIvory;
  varying float vEnergy;
  varying float vSeed;
  varying float vEmber;

  void main() {
    // Branchless circular glow: no sqrt(), no pow(), no discard() stall on mobile GPUs
    vec2 uv = gl_PointCoord - 0.5;
    float r2 = dot(uv, uv);
    float falloff = max(0.0, 1.0 - r2 * 4.0);
    float soft = falloff * falloff;
    float glow = mix(falloff, soft * (1.35 - 0.35 * r2 * 4.0), vEmber);
    vec3 col = mix(uAmber, uHot, smoothstep(0.35, 0.85, vSeed));
    col = mix(col, uIvory, smoothstep(0.84, 0.99, vSeed));
    gl_FragColor = vec4(col, glow * vEnergy * mix(0.82, 0.98, vEmber));
  }
`;

/**
 * Scroll-driven 3D GLSL particle morphing engine rendered over the sculpted hands.
 * Morphs continuously across three mathematical forms:
 *   01: Fibonacci Molten Sphere
 *   02: Double-Interlocking Precision Torus
 *   03: Converging Architectural Portal Tunnel
 */
export function OrbScene({ progressRef }: OrbSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isTouchMobile =
      window.matchMedia('(pointer: coarse)').matches && window.innerWidth < 1024;
    const prefersReduced =
      !isTouchMobile && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let disposed = false;
    let started = false;
    let cleanupScene: (() => void) | null = null;
    let idleId = 0;
    let timerId = 0;

    const startScene = () => {
      if (started || disposed) return;
      started = true;
      bootIo.disconnect();
      if (idleId && 'cancelIdleCallback' in window) {
        (window as unknown as { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(idleId);
        idleId = 0;
      }
      if (timerId) {
        window.clearTimeout(timerId);
        timerId = 0;
      }

      const isSoftwareGl = detectSoftwareWebGL();

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({
          antialias: !isSoftwareGl && !isTouchMobile,
          alpha: true,
          powerPreference: isTouchMobile ? 'default' : 'high-performance',
        });
      } catch {
        return;
      }

    const dpr = isSoftwareGl
      ? 1
      : isTouchMobile
        ? 1
        : Math.min(window.devicePixelRatio || 1, 1.35);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 40);
    camera.position.set(0, 0, 6.1);

    const group = new THREE.Group();
    scene.add(group);

    const count = isTouchMobile ? 1800 : isSoftwareGl ? 2200 : 4200;
    const posA = new Float32Array(count * 3); // Sphere
    const posB = new Float32Array(count * 3); // Precision Interlocking Torus
    const posC = new Float32Array(count * 3); // Architectural Portal Vortex
    const seeds = new Float32Array(count);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const t = i / count;
      const seed = Math.abs((Math.sin(i * 91.73 + 17.3) * 43758.5453) % 1);
      seeds[i] = seed;

      // Form A: Molten Fibonacci Sphere (with subtle outer corona shells)
      const y = 1 - t * 2;
      const rFlat = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const sphereR = seed > 0.88 ? 1.85 + seed * 0.55 : 1.42 + (seed - 0.5) * 0.14;
      posA[i3] = Math.cos(theta) * rFlat * sphereR;
      posA[i3 + 1] = y * sphereR;
      posA[i3 + 2] = Math.sin(theta) * rFlat * sphereR;

      // Form B: Double interlocking precision torus rings
      const isSecond = i % 2 === 0;
      const u = (i * 0.068) % (Math.PI * 2);
      const v = seed * Math.PI * 2;
      const R = 1.65;
      const tube = 0.28 + seed * 0.14;
      const tx = (R + tube * Math.cos(v)) * Math.cos(u);
      const ty = (R + tube * Math.cos(v)) * Math.sin(u);
      const tz = tube * Math.sin(v);
      if (isSecond) {
        posB[i3] = tx;
        posB[i3 + 1] = ty * Math.cos(0.95) - tz * Math.sin(0.95);
        posB[i3 + 2] = ty * Math.sin(0.95) + tz * Math.cos(0.95);
      } else {
        posB[i3] = ty;
        posB[i3 + 1] = tx * Math.cos(-0.85) - tz * Math.sin(-0.85);
        posB[i3 + 2] = tx * Math.sin(-0.85) + tz * Math.cos(-0.85);
      }

      // Form C: Architectural Portal Tunnel (concentric converging perspective rings)
      const ringIdx = i % 14;
      const depth = (ringIdx / 13) * 5.2 - 2.6;
      const tunnelR = 0.82 + (ringIdx / 13) * 1.95 + (seed - 0.5) * 0.12;
      const ang = (i * 2.39996 + ringIdx * 0.4) % (Math.PI * 2);
      posC[i3] = Math.cos(ang) * tunnelR;
      posC[i3 + 1] = Math.sin(ang) * tunnelR;
      posC[i3 + 2] = depth;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(posA, 3));
    geo.setAttribute('aPosB', new THREE.BufferAttribute(posB, 3));
    geo.setAttribute('aPosC', new THREE.BufferAttribute(posC, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uAmber: { value: new THREE.Color('#E8A861') },
        uHot: { value: new THREE.Color('#FFBE6B') },
        uIvory: { value: new THREE.Color('#FFF4DF') },
      },
      vertexShader: MORPH_VERTEX_SHADER,
      fragmentShader: MORPH_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(geo, mat);
    group.add(points);

    // Subtle concentric hairline rings framing the core
    const addRing = (radius: number, opacity: number, rx: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: new THREE.Color('#E8A861'),
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
      });
      const line = new THREE.Line(lineGeo, lineMat);
      line.rotation.x = rx;
      group.add(line);
      return line;
    };
    const haloA = addRing(2.1, 0.22, Math.PI * 0.44);
    const haloB = addRing(2.55, 0.12, Math.PI * 0.62);
    // Lightweight converging portal gate rings (only 192 vertices total) that frame the camera fly-through
    const portalRingA = addRing(1.55, 0.16, 0.0);
    portalRingA.position.z = 1.65;
    const portalRingB = addRing(2.15, 0.1, 0.0);
    portalRingB.position.z = 3.05;

    let winW = Math.max(1, window.innerWidth);
    let winH = Math.max(1, window.innerHeight);
    let lastCanvasW = 0;
    let lastCanvasH = 0;

    const updateSize = (force = false) => {
      const nextWinW = Math.max(1, window.innerWidth);
      const nextWinH = Math.max(1, window.innerHeight);
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      if (
        !force &&
        isTouchMobile &&
        w === lastCanvasW &&
        Math.abs(h - lastCanvasH) < 180
      ) {
        return;
      }
      winW = nextWinW;
      winH = nextWinH;
      lastCanvasW = w;
      lastCanvasH = h;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize(true);
    if (!isSoftwareGl && !isTouchMobile) {
      renderer.compile(scene, camera);
    }

    let isVisible = false;
    let contextLost = false;
    let smoothProgress = progressRef.current;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetMouseX = (e.clientX / winW - 0.5) * 2;
      targetMouseY = (e.clientY / winH - 0.5) * 2;
    };

    const scheduler = createFrameScheduler(renderer, isSoftwareGl);

    const renderFrame = () => {
      if (contextLost) return;
      const now = performance.now();
      const delta = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!prefersReduced) elapsed += delta;

      smoothProgress = prefersReduced
        ? progressRef.current
        : THREE.MathUtils.damp(smoothProgress, progressRef.current, 6.0, delta);
      mouseX = THREE.MathUtils.damp(mouseX, targetMouseX, 3.5, delta);
      mouseY = THREE.MathUtils.damp(mouseY, targetMouseY, 3.5, delta);

      mat.uniforms.uProgress.value = smoothProgress;
      mat.uniforms.uTime.value = elapsed;

      points.rotation.y = elapsed * 0.16 + smoothProgress * 1.4;
      points.rotation.x = Math.sin(elapsed * 0.14) * 0.12;
      haloA.rotation.z = elapsed * 0.18 + smoothProgress * 0.85;
      haloB.rotation.z = -elapsed * 0.12 - smoothProgress * 0.65;

      // Bring portal guide rings forward into view only during chapters 2 & 3
      const portalAlpha = THREE.MathUtils.smoothstep(smoothProgress, 0.36, 0.85);
      (portalRingA.material as THREE.LineBasicMaterial).opacity = 0.04 + portalAlpha * 0.24;
      (portalRingB.material as THREE.LineBasicMaterial).opacity = 0.02 + portalAlpha * 0.16;
      portalRingA.rotation.z = -elapsed * 0.12 + smoothProgress * 1.1;
      portalRingB.rotation.z = elapsed * 0.09 - smoothProgress * 0.9;
      portalRingA.position.z = 1.1 + smoothProgress * 1.65;
      portalRingB.position.z = 2.15 + smoothProgress * 2.05;

      // Kinetic spatial camera path:
      // 0.00 -> 0.35: Sweeping orbital approach around the molten sphere
      // 0.35 -> 0.70: Banked side arc orbiting around the interlocking double torus
      // 0.70 -> 1.00: Forward warp fly-through straight down the converging portal tunnel
      const p = prefersReduced ? 0 : smoothProgress;
      const orbitCurve = Math.sin(p * Math.PI * 1.45);
      const divePush = THREE.MathUtils.smoothstep(p, 0.55, 1.0);

      const camX = -0.62 * (1 - p) + orbitCurve * 0.88 + mouseX * 0.36;
      const camY = 0.28 * (1 - p) + Math.sin(p * Math.PI) * 0.42 - mouseY * 0.22;
      const camZ = 6.35 - p * 2.25 - divePush * 1.85;

      const targetFov = 44 + p * 8 + divePush * 9;
      if (Math.abs(camera.fov - targetFov) > 0.005) {
        camera.fov = targetFov;
        camera.updateProjectionMatrix();
      }

      camera.position.set(camX, camY, camZ);
      camera.lookAt(mouseX * 0.12, -mouseY * 0.08, -divePush * 1.4);
      // Subtle cinematic bank during the side arc, leveling out into the portal
      camera.rotation.z += orbitCurve * 0.045 * (1 - divePush);

      group.rotation.y = mouseX * 0.14;
      group.rotation.x = mouseY * 0.1;

      renderer.render(scene, camera);

      if (isVisible && !document.hidden && !contextLost) {
        if (!prefersReduced || Math.abs(progressRef.current - smoothProgress) > 0.001) {
          scheduler.scheduleNext(renderFrame);
        }
      }
    };

    const onScrollSync = () => {
      if (prefersReduced && isVisible && !contextLost && !document.hidden) {
        scheduler.scheduleNext(renderFrame);
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      scheduler.stop();
    };

    const onContextRestored = () => {
      contextLost = false;
      updateSize(true);
      lastTime = performance.now();
      renderFrame();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible && !document.hidden && !contextLost) {
          isVisible = true;
          lastTime = performance.now();
          scheduler.scheduleNext(renderFrame);
        } else {
          isVisible = nextVisible;
        }
      },
      { threshold: 0.01 },
    );

    const onVisibility = () => {
      if (!document.hidden && isVisible && !contextLost && !prefersReduced) {
        lastTime = performance.now();
        scheduler.scheduleNext(renderFrame);
      }
    };

    const onResize = () => updateSize(false);
    const onOrientation = () => updateSize(true);

    const ro = new ResizeObserver(() => updateSize(false));
    ro.observe(container);

    io.observe(container);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored, false);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onOrientation, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScrollSync, { passive: true });

    // Initial static frame so first reveal never flashes empty
    renderer.render(scene, camera);

      cleanupScene = () => {
        scheduler.stop();
        ro.disconnect();
        io.disconnect();
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('orientationchange', onOrientation);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('scroll', onScrollSync);
        disposeObjectTree(scene);
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    };

    const bootIo = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          startScene();
        }
      },
      { rootMargin: isTouchMobile ? '500px 0px' : '600px 0px' },
    );
    bootIo.observe(container);

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    // On mobile, strictly wait until user scrolls near the stage so HeroScene stays silky smooth
    if (!isTouchMobile) {
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(startScene, { timeout: 900 });
      } else {
        timerId = window.setTimeout(startScene, 650);
      }
    }

    return () => {
      disposed = true;
      bootIo.disconnect();
      if (idleId && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timerId) window.clearTimeout(timerId);
      cleanupScene?.();
    };
  }, [progressRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
    />
  );
}
