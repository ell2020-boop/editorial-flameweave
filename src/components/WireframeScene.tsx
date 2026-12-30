import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createFrameScheduler,
  createSmoothClock,
  detectSoftwareWebGL,
  disposeObjectTree,
} from '../utils/webgl';

interface WireframeSceneProps {
  activeIndex: number;
}

/**
 * Append edges of a wireframe box volume into a shared segment buffer so each
 * architectural model renders in just 1 bright + 1 soft draw call.
 */
function pushBoxEdges(
  verts: number[],
  w: number,
  h: number,
  d: number,
  x: number,
  y: number,
  z: number,
  nodePoints?: number[],
) {
  const hw = w / 2;
  const hh = h / 2;
  const hd = d / 2;
  const x0 = x - hw;
  const x1 = x + hw;
  const y0 = y - hh;
  const y1 = y + hh;
  const z0 = z - hd;
  const z1 = z + hd;

  // Bottom face (4 edges)
  verts.push(x0, y0, z0, x1, y0, z0);
  verts.push(x1, y0, z0, x1, y0, z1);
  verts.push(x1, y0, z1, x0, y0, z1);
  verts.push(x0, y0, z1, x0, y0, z0);
  // Top face (4 edges)
  verts.push(x0, y1, z0, x1, y1, z0);
  verts.push(x1, y1, z0, x1, y1, z1);
  verts.push(x1, y1, z1, x0, y1, z1);
  verts.push(x0, y1, z1, x0, y1, z0);
  // Vertical pillars (4 edges)
  verts.push(x0, y0, z0, x0, y1, z0);
  verts.push(x1, y0, z0, x1, y1, z0);
  verts.push(x1, y0, z1, x1, y1, z1);
  verts.push(x0, y0, z1, x0, y1, z1);

  if (nodePoints) {
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          nodePoints.push(x + sx * hw, y + sy * hh, z + sz * hd);
        }
      }
    }
  }
}

function pushPolylineSegments(verts: number[], pts: [number, number, number][]) {
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    verts.push(a[0], a[1], a[2], b[0], b[1], b[2]);
  }
}

function buildSegments(verts: number[], mat: THREE.LineBasicMaterial) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  return new THREE.LineSegments(geo, mat);
}

function buildNodes(coords: number[], color: number, size: number) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3));
  const mat = new THREE.PointsMaterial({
    color,
    size,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  return new THREE.Points(geo, mat);
}

/** 01: Cantilevered Coastal Luxury Villa Wireframe */
function buildVillaGroup(): THREE.Group {
  const g = new THREE.Group();
  const brightMat = new THREE.LineBasicMaterial({
    color: 0xffd584,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
  });
  const softMat = new THREE.LineBasicMaterial({
    color: 0xfff0cc,
    transparent: true,
    opacity: 0.56,
    blending: THREE.AdditiveBlending,
  });
  const brightVerts: number[] = [];
  const softVerts: number[] = [];
  const nodes: number[] = [];

  // Stepped travertine plinth & terrace
  pushBoxEdges(softVerts, 4.6, 0.22, 3.0, 0, -0.82, 0, nodes);
  pushBoxEdges(brightVerts, 3.2, 0.14, 2.2, -0.5, -0.64, -0.15, nodes);

  // Main ground pavilion
  pushBoxEdges(brightVerts, 2.8, 0.92, 1.85, -0.65, -0.12, -0.15, nodes);
  // Dramatic cantilevered upper wing
  pushBoxEdges(brightVerts, 3.55, 0.78, 1.55, 0.42, 0.76, 0.05, nodes);
  // Thin floating roof overhang plane
  pushBoxEdges(brightVerts, 4.2, 0.08, 1.9, 0.35, 1.22, 0.05, nodes);
  // Infinity pool perimeter recessed in front terrace
  pushBoxEdges(brightVerts, 2.0, 0.06, 1.05, 1.15, -0.7, 0.85);

  // Structural columns supporting cantilever + window mullions
  const colLines: [number, number, number, number, number, number][] = [
    [1.75, -0.7, 0.55, 1.75, 0.37, 0.55],
    [1.75, -0.7, -0.45, 1.75, 0.37, -0.45],
    [0.85, -0.7, 0.55, 0.85, 0.37, 0.55],
    [-1.6, -0.56, 0.77, -1.6, 0.34, 0.77],
    [-1.0, -0.56, 0.77, -1.0, 0.34, 0.77],
    [-0.4, -0.56, 0.77, -0.4, 0.34, 0.77],
    [0.2, -0.56, 0.77, 0.2, 0.34, 0.77],
    [-0.6, 0.37, 0.82, -0.6, 1.15, 0.82],
    [0.15, 0.37, 0.82, 0.15, 1.15, 0.82],
    [0.9, 0.37, 0.82, 0.9, 1.15, 0.82],
    [1.65, 0.37, 0.82, 1.65, 1.15, 0.82],
    [-2.3, -1.1, 1.5, -2.3, 1.55, 1.5],
    [2.3, -1.1, -1.5, 2.3, 1.55, -1.5],
  ];
  for (const [x1, y1, z1, x2, y2, z2] of colLines) {
    softVerts.push(x1, y1, z1, x2, y2, z2);
  }

  g.add(buildSegments(brightVerts, brightMat));
  g.add(buildSegments(softVerts, softMat));

  // Drafting floor elevation grid
  const grid = new THREE.GridHelper(6.6, 14, 0xffd584, 0x7a572d);
  grid.position.y = -0.94;
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.48;
  g.add(grid);

  g.add(buildNodes(nodes, 0xfff8e6, 0.12));
  return g;
}

/** 02: Ascending Precision Corporate Monolith / Skybridge Towers */
function buildMonolithGroup(): THREE.Group {
  const g = new THREE.Group();
  const brightMat = new THREE.LineBasicMaterial({
    color: 0xffd584,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
  });
  const softMat = new THREE.LineBasicMaterial({
    color: 0xfff0cc,
    transparent: true,
    opacity: 0.54,
    blending: THREE.AdditiveBlending,
  });
  const brightVerts: number[] = [];
  const softVerts: number[] = [];
  const nodes: number[] = [];

  pushBoxEdges(softVerts, 4.0, 0.28, 2.8, 0, -0.98, 0, nodes);
  pushBoxEdges(brightVerts, 1.25, 2.75, 1.25, -0.92, 0.54, 0, nodes);
  pushBoxEdges(brightVerts, 1.2, 2.15, 1.2, 0.95, 0.24, -0.15, nodes);
  pushBoxEdges(softVerts, 0.72, 3.2, 0.72, 0.08, 0.76, -0.78, nodes);
  pushBoxEdges(brightVerts, 0.65, 0.36, 0.68, 0.02, 0.9, -0.05, nodes);

  for (let i = 1; i <= 7; i++) {
    const y = -0.72 + i * 0.34;
    softVerts.push(-1.55, y, 0.63, -0.3, y, 0.63);
    softVerts.push(-1.55, y, -0.63, -0.3, y, -0.63);
    if (y < 1.28) {
      softVerts.push(0.35, y, 0.45, 1.55, y, 0.45);
      softVerts.push(0.35, y, -0.75, 1.55, y, -0.75);
    }
  }
  softVerts.push(
    -1.55, -0.84, 0.63, -0.3, 0.52, 0.63,
    -0.3, -0.84, 0.63, -1.55, 0.52, 0.63,
    0.35, -0.84, 0.45, 1.55, 0.52, 0.45,
  );

  g.add(buildSegments(brightVerts, brightMat));
  g.add(buildSegments(softVerts, softMat));

  const grid = new THREE.GridHelper(6.6, 14, 0xffd584, 0x7a572d);
  grid.position.y = -1.12;
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.48;
  g.add(grid);

  g.add(buildNodes(nodes, 0xfff8e6, 0.12));
  return g;
}

/** 03: Serene Curved Sanctuary Pavilion & Lotus Dome Wireframe */
function buildSanctuaryGroup(): THREE.Group {
  const g = new THREE.Group();
  const brightMat = new THREE.LineBasicMaterial({
    color: 0xffd584,
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
  });
  const softMat = new THREE.LineBasicMaterial({
    color: 0xfff0cc,
    transparent: true,
    opacity: 0.56,
    blending: THREE.AdditiveBlending,
  });
  const brightVerts: number[] = [];
  const softVerts: number[] = [];
  const nodes: number[] = [];

  // Concentric terraced sanctuary rings
  const ringRadii = [2.4, 1.95, 1.45, 0.85];
  ringRadii.forEach((r, idx) => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push([Math.cos(a) * r, -0.92 + idx * 0.06, Math.sin(a) * r]);
    }
    pushPolylineSegments(idx % 2 === 0 ? brightVerts : softVerts, pts);
  });

  // Colonnade ring of 12 slim pillars
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x = Math.cos(a) * 1.85;
    const z = Math.sin(a) * 1.85;
    brightVerts.push(x, -0.82, z, x, 0.45, z);
    nodes.push(x, 0.45, z, x, -0.82, z);
  }

  // Upper floating entablature halo ring
  const topPts: [number, number, number][] = [];
  for (let i = 0; i <= 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    topPts.push([Math.cos(a) * 1.85, 0.45, Math.sin(a) * 1.85]);
  }
  pushPolylineSegments(brightVerts, topPts);

  // Vaulted meridian dome ribs merged into softVerts
  for (let i = 0; i < 10; i++) {
    const az = (i / 10) * Math.PI;
    const arcPts: [number, number, number][] = [];
    for (let j = 0; j <= 32; j++) {
      const th = (j / 32) * Math.PI;
      const r = 1.72;
      arcPts.push([
        Math.cos(th) * r * Math.cos(az),
        0.45 + Math.sin(th) * 1.15,
        Math.cos(th) * r * Math.sin(az),
      ]);
    }
    pushPolylineSegments(softVerts, arcPts);
  }

  // Suspended golden apex halo
  const haloPts: [number, number, number][] = [];
  for (let i = 0; i <= 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    haloPts.push([Math.cos(a) * 0.56, 1.48, Math.sin(a) * 0.56]);
  }
  pushPolylineSegments(brightVerts, haloPts);

  g.add(buildSegments(brightVerts, brightMat));
  g.add(buildSegments(softVerts, softMat));

  const grid = new THREE.GridHelper(6.6, 14, 0xffd584, 0x7a572d);
  grid.position.y = -0.96;
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.42;
  g.add(grid);

  g.add(buildNodes(nodes, 0xfff8e6, 0.12));
  return g;
}

/**
 * Interactive Three.js 3D architectural CAD blueprint viewer.
 * Smoothly cross-scales between Villa (01), Monolith Towers (02), and
 * Sanctuary Pavilion (03), and lets visitors drag directly to orbit in 3D.
 */
export function WireframeScene({ activeIndex }: WireframeSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeIdxRef = useRef(activeIndex);
  const wakeRenderRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeIdxRef.current = activeIndex;
    wakeRenderRef.current?.();
  }, [activeIndex]);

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
    let wakeRender: (() => void) | null = null;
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
          stencil: false,
          preserveDrawingBuffer: false,
          powerPreference: isTouchMobile ? 'default' : 'high-performance',
        });
      } catch {
        return;
      }

    const dpr = isSoftwareGl
      ? 1
      : isTouchMobile
        ? Math.min(window.devicePixelRatio || 1, 1.2)
        : Math.min(window.devicePixelRatio || 1, 1.35);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 40);
    camera.position.set(0, 1.8, 7.6);
    camera.lookAt(0, 0.08, 0);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const models = [buildVillaGroup(), buildMonolithGroup(), buildSanctuaryGroup()];
    const scales = [1, 0.001, 0.001];
    models.forEach((m, i) => {
      m.scale.setScalar(scales[i]);
      m.visible = i === 0;
      stageGroup.add(m);
    });

    let lastCanvasW = 0;
    let lastCanvasH = 0;
    const updateSize = (force = false) => {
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
      lastCanvasW = w;
      lastCanvasH = h;
      camera.aspect = w / h;
      // Pull camera slightly back on narrow viewports so the full villa & sanctuary fit cleanly
      const stageScale = camera.aspect < 1.05 ? THREE.MathUtils.clamp(camera.aspect * 0.92, 0.72, 0.98) : 1;
      stageGroup.scale.setScalar(stageScale);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    updateSize(true);
    if (!isSoftwareGl && !isTouchMobile) {
      renderer.compile(scene, camera);
    }

    // Pointer drag-to-orbit directly on the 3D blueprint (never hijacks vertical phone scrolling)
    let isDragging = false;
    let activePointerId: number | null = null;
    let touchLockedAxis: 'none' | 'horizontal' | 'vertical' = 'none';
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let userYaw = 0.52;
    let userPitch = 0.08;
    let targetYaw = 0.52;
    let targetPitch = 0.08;

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      activePointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (e.pointerType === 'mouse') {
        isDragging = true;
        touchLockedAxis = 'horizontal';
      } else {
        isDragging = false;
        touchLockedAxis = 'none';
      }
    };
    const onMove = (e: PointerEvent) => {
      if (activePointerId !== e.pointerId) return;
      if (e.pointerType !== 'mouse' && touchLockedAxis === 'none') {
        const totalDx = Math.abs(e.clientX - startX);
        const totalDy = Math.abs(e.clientY - startY);
        if (totalDx < 6 && totalDy < 6) return;
        if (totalDx > totalDy * 1.15) {
          touchLockedAxis = 'horizontal';
          isDragging = true;
        } else {
          touchLockedAxis = 'vertical';
          activePointerId = null;
          return;
        }
      }
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetYaw += dx * 0.008;
      targetPitch = Math.max(-0.28, Math.min(0.45, targetPitch + dy * 0.005));
      wakeRender?.();
    };
    const onUp = (e: PointerEvent) => {
      if (activePointerId !== null && e.pointerId !== activePointerId) return;
      isDragging = false;
      activePointerId = null;
      touchLockedAxis = 'none';
    };

    container.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });

    let isVisible = false;
    let contextLost = false;
    const smoothClock = createSmoothClock(0.033);
    const scheduler = createFrameScheduler(renderer, isSoftwareGl);

    const renderFrame = () => {
      if (contextLost) return;
      const delta = smoothClock.tick();

      if (!isDragging && !prefersReduced) {
        targetYaw += delta * 0.22;
      }

      userYaw = THREE.MathUtils.damp(userYaw, targetYaw, 6.2, delta);
      userPitch = THREE.MathUtils.damp(userPitch, targetPitch, 6.2, delta);

      stageGroup.rotation.y = userYaw;
      stageGroup.rotation.x = userPitch;

      const desired = activeIdxRef.current;
      let needsScaleSettle = false;
      for (let i = 0; i < models.length; i++) {
        const m = models[i];
        const targetScale = i === desired ? 1 : 0.001;
        const diff = Math.abs(scales[i] - targetScale);
        if (diff > 0.002) {
          scales[i] = THREE.MathUtils.damp(scales[i], targetScale, 7.6, delta);
          m.scale.setScalar(scales[i]);
          if (Math.abs(scales[i] - targetScale) > 0.01) needsScaleSettle = true;
        } else if (scales[i] !== targetScale) {
          scales[i] = targetScale;
          m.scale.setScalar(targetScale);
        }
        m.visible = scales[i] > 0.015;
      }

      renderer.render(scene, camera);

      const needsOrbitSettle =
        Math.abs(targetYaw - userYaw) > 0.001 || Math.abs(targetPitch - userPitch) > 0.001;
      if (
        isVisible &&
        !document.hidden &&
        !contextLost &&
        (!prefersReduced || isDragging || needsOrbitSettle || needsScaleSettle)
      ) {
        scheduler.scheduleNext(renderFrame);
      }
    };

    wakeRender = () => {
      if (isVisible && !document.hidden && !contextLost) {
        smoothClock.reset();
        scheduler.scheduleNext(renderFrame);
      }
    };
    wakeRenderRef.current = wakeRender;

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      scheduler.stop();
    };

    const onContextRestored = () => {
      contextLost = false;
      updateSize(true);
      smoothClock.reset();
      renderFrame();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible && !document.hidden && !contextLost) {
          isVisible = true;
          smoothClock.reset();
          scheduler.scheduleNext(renderFrame);
        } else {
          isVisible = nextVisible;
        }
      },
      { threshold: 0.02 },
    );

    const onVisibility = () => {
      if (!document.hidden && isVisible && !contextLost && !prefersReduced) {
        smoothClock.reset();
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
    renderer.render(scene, camera);

      cleanupScene = () => {
        wakeRenderRef.current = null;
        scheduler.stop();
        ro.disconnect();
        io.disconnect();
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
        document.removeEventListener('visibilitychange', onVisibility);
        container.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('orientationchange', onOrientation);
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
      { rootMargin: isTouchMobile ? '900px 0px' : '750px 0px' },
    );
    bootIo.observe(container);

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    // Stagger idle pre-warm behind Hero and Orb scenes so initial scroll & load stay ultra-fast
    const idleTimeout = isTouchMobile ? 3200 : 2600;
    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(startScene, { timeout: idleTimeout });
    } else {
      timerId = window.setTimeout(startScene, isTouchMobile ? 2800 : 2200);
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
  }, []);

  return (
    <div
      ref={mountRef}
      data-cursor="DRAG"
      role="img"
      aria-label="Interactive rotating 3D architectural wireframe blueprint, drag to orbit"
      className="h-full w-full touch-pan-y cursor-grab active:cursor-grabbing [contain:paint_layout_style]"
    />
  );
}
