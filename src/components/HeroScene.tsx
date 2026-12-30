import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createFrameScheduler,
  createSmoothClock,
  detectSoftwareWebGL,
  disposeObjectTree,
} from '../utils/webgl';

const KNOT_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uScroll;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vWave;

  void main() {
    vLocalPos = position;
    float wave = sin(position.x * 2.4 + uTime * 1.1) * cos(position.y * 2.1 - uTime * 0.85);
    vWave = wave;
    vec3 displaced = position + normal * (wave * 0.045 + uScroll * 0.42 * normalize(position));
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const KNOT_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform vec3 uColorCore;
  uniform vec3 uColorAmber;
  uniform vec3 uColorBright;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  varying float vWave;

  // Smooth trigonometric turbulence for organic liquid-metal reflections (no hard stripes)
  float liquidSheen(vec3 p, float t) {
    float a = sin(p.x * 2.1 + t * 0.65) * cos(p.y * 1.9 - t * 0.5);
    float b = sin(p.z * 2.7 - t * 0.55 + a * 1.4) * cos(p.x * 1.6 + t * 0.4);
    return 0.5 + 0.5 * (a * 0.55 + b * 0.45);
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float ndv = clamp(dot(N, V), 0.0, 1.0);

    // Luminous smoked-bronze core with vivid molten-gold Fresnel edge & dual studio highlights
    float fresnel = pow(1.0 - ndv, 2.2);
    float sharpRim = pow(1.0 - ndv, 4.8);
    float sheen = liquidSheen(vLocalPos, uTime);

    // Dual studio rim lights (warm key top-right, amber fill back-left)
    vec3 L1 = normalize(vec3(0.75, 0.85, 0.45));
    vec3 L2 = normalize(vec3(-0.7, -0.25, 0.55));
    float spec1 = pow(max(dot(N, normalize(L1 + V)), 0.0), 48.0);
    float spec2 = pow(max(dot(N, normalize(L2 + V)), 0.0), 28.0);

    vec3 col = uColorCore;
    col += uColorAmber * fresnel * (1.05 + sheen * 0.65);
    col += uColorBright * sharpRim * 1.45;
    col += uColorBright * spec1 * 1.1;
    col += uColorAmber * spec2 * 0.58;
    col += uColorAmber * smoothstep(0.55, 0.96, sheen) * (0.22 + fresnel * 0.6);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const PARTICLE_VERTEX_SHADER = `
  attribute float aScale;
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScroll;
  varying float vTwinkle;
  varying float vTone;
  varying float vEmber;

  void main() {
    vec3 p = position;
    // Gentle organic drift along harmonic orbits
    float phase = uTime * 0.5 + aSeed * 19.0;
    p.x += sin(phase) * 0.085;
    p.y += cos(phase * 0.88 + aSeed * 7.0) * 0.085;
    p.z += sin(phase * 0.76 + aSeed * 13.0) * 0.085;

    // Explosive radial dispersion as user scrolls past the hero
    vec3 dir = normalize(p + vec3(0.0001));
    p += dir * (uScroll * uScroll * 4.6 + uScroll * aSeed * 1.8);

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;

    // Two-tier particle sizing: crisp visible diamond stardust + luminous hero embers
    float isEmber = step(0.85, aSeed);
    float depthScale = 7.8 / max(1.8, -mvPos.z);
    float basePx = mix(1.6 + aScale * 1.05, 3.35 + aScale * 1.4, isEmber);
    gl_PointSize = clamp(basePx * uPixelRatio * depthScale, 1.5, mix(4.6, 8.8, isEmber));

    vTwinkle = 0.72 + 0.28 * sin(uTime * (1.15 + aSeed * 2.4) + aSeed * 41.0);
    vTone = aSeed;
    vEmber = isEmber;
  }
`;

const PARTICLE_FRAGMENT_SHADER = `
  uniform vec3 uAmber;
  uniform vec3 uIvory;
  varying float vTwinkle;
  varying float vTone;
  varying float vEmber;

  void main() {
    // Branchless circular glow: no sqrt(), no pow(), no discard() stall on mobile GPUs
    vec2 uv = gl_PointCoord - 0.5;
    float r2 = dot(uv, uv);
    float falloff = max(0.0, 1.0 - r2 * 4.0);
    float soft = falloff * falloff;
    float glow = mix(falloff * 1.15, soft * (1.5 - 0.35 * r2 * 4.0), vEmber);
    vec3 col = mix(uAmber, uIvory, smoothstep(0.58, 0.94, vTone));
    float alpha = min(1.0, glow * vTwinkle * mix(0.95, 1.0, vEmber));
    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Live Three.js WebGL hero sculpture:
 * A smoked-obsidian & molten-gold GLSL TorusKnot wrapped in 5,600 fast
 * two-tier champagne-gold particles (dense micro stardust + sparkling embers)
 * and rotating precision orbital rings that react to mouse tilt and scroll.
 */
export function HeroScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isTouchMobile =
      window.matchMedia('(pointer: coarse)').matches && window.innerWidth < 1024;
    const prefersReduced =
      !isTouchMobile && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
        ? Math.min(window.devicePixelRatio || 1, 1.15)
        : Math.min(window.devicePixelRatio || 1, 1.25);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.45;
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0, 7.6);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Primary sculpted smoked-bronze & molten-gold liquid knot (balanced tessellation for 60fps)
    const knotSegs = isSoftwareGl || isTouchMobile ? 84 : 112;
    const knotRadial = isSoftwareGl || isTouchMobile ? 14 : 18;
    const knotGeo = new THREE.TorusKnotGeometry(1.36, 0.25, knotSegs, knotRadial, 2, 3);
    const knotMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uColorCore: { value: new THREE.Color('#1A130B') },
        uColorAmber: { value: new THREE.Color('#FFCA6E') },
        uColorBright: { value: new THREE.Color('#FFF6E0') },
      },
      vertexShader: KNOT_VERTEX_SHADER,
      fragmentShader: KNOT_FRAGMENT_SHADER,
      transparent: false,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    rootGroup.add(knotMesh);

    // Crisp luminous golden wireframe cage hovering around the knot (lower segments reduce additive overdraw)
    const wireGeo = new THREE.TorusKnotGeometry(1.42, 0.265, isTouchMobile ? 36 : 48, 6, 2, 3);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#FFCE7A'),
      wireframe: true,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // 2. Crisp, fast two-tier molten-gold stardust hugging the sculpture + halo
    const particleCount = isTouchMobile ? 1500 : isSoftwareGl ? 1800 : 3200;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const seeds = new Float32Array(particleCount);

    // Sample surface points along the torus knot curve plus outer luxury halo
    const knotSampler = new THREE.TorusKnotGeometry(1.46, 0.42, 160, 14, 2, 3);
    const posAttr = knotSampler.getAttribute('position');
    const srcCount = posAttr.count;

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const seed = (Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
      const normSeed = Math.abs(seed);
      seeds[i] = normSeed;

      if (i < particleCount * 0.76) {
        const srcIdx = Math.floor((i / (particleCount * 0.76)) * srcCount) % srcCount;
        const spread = 0.06 + normSeed * 0.28;
        const theta = i * 2.39996;
        const phi = normSeed * Math.PI;
        positions[i3] = posAttr.getX(srcIdx) + Math.sin(phi) * Math.cos(theta) * spread;
        positions[i3 + 1] = posAttr.getY(srcIdx) + Math.sin(phi) * Math.sin(theta) * spread;
        positions[i3 + 2] = posAttr.getZ(srcIdx) + Math.cos(phi) * spread;
        scales[i] = 0.8 + Math.pow(normSeed, 1.8) * 1.9;
      } else {
        // Outer floating golden nebula dust
        const radius = 2.45 + normSeed * 2.65;
        const u = Math.random() * Math.PI * 2;
        const v = Math.acos(2 * Math.random() - 1);
        positions[i3] = radius * Math.sin(v) * Math.cos(u);
        positions[i3 + 1] = radius * Math.sin(v) * Math.sin(u);
        positions[i3 + 2] = radius * Math.cos(v);
        scales[i] = 0.65 + normSeed * 1.5;
      }
    }
    knotSampler.dispose();

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const pMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uScroll: { value: 0 },
        uAmber: { value: new THREE.Color('#FFC973') },
        uIvory: { value: new THREE.Color('#FFFFFF') },
      },
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    rootGroup.add(particles);

    // 3. Precision architectural gyroscopic rings
    const createOrbitRing = (radius: number, opacity: number, tiltX: number, tiltZ: number) => {
      const pts: THREE.Vector3[] = [];
      const segs = 128;
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color('#FFC973'),
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
      });
      const line = new THREE.Line(geo, mat);
      line.rotation.set(tiltX, 0, tiltZ);
      return line;
    };

    const ringA = createOrbitRing(2.58, 0.44, Math.PI * 0.34, 0.22);
    const ringB = createOrbitRing(2.96, 0.28, Math.PI * 0.62, -0.35);
    const ringC = createOrbitRing(2.22, 0.36, Math.PI * 0.48, 0.88);
    rootGroup.add(ringA, ringB, ringC);

    let winW = Math.max(1, window.innerWidth);
    let winH = Math.max(1, window.innerHeight);
    let lastCanvasW = 0;
    let lastCanvasH = 0;

    // Sizing helper: place sculpture boldly right of center on desktop.
    // On mobile, skip tiny height-only resizes caused by browser URL bar collapsing mid-scroll.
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

      if (w >= 960) {
        rootGroup.position.set(0, 0.12, -0.2);
        rootGroup.scale.setScalar(1.06);
      } else if (w >= 640) {
        rootGroup.position.set(0, 0.14, -0.5);
        rootGroup.scale.setScalar(0.95);
      } else {
        // Aspect-aware framing so the knot & orbital rings never clip on narrow portrait phones
        const aspectScale = THREE.MathUtils.clamp(camera.aspect * 1.18, 0.72, 0.94);
        rootGroup.position.set(0, 0.12, -0.55);
        rootGroup.scale.setScalar(aspectScale);
      }
    };

    updateSize(true);
    if (!isSoftwareGl && !isTouchMobile) {
      renderer.compile(scene, camera);
    }

    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetScroll = 0;
    let smoothScroll = 0;
    let isVisible = true;
    let contextLost = false;
    let elapsed = 0;
    const smoothClock = createSmoothClock(0.033);
    const scheduler = createFrameScheduler(renderer, isSoftwareGl);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetMouseX = (e.clientX / winW - 0.5) * 2;
      targetMouseY = (e.clientY / winH - 0.5) * 2;
    };

    const onScroll = () => {
      targetScroll = Math.min(1, Math.max(0, window.scrollY / winH));
      if (prefersReduced && isVisible && !contextLost && !document.hidden) {
        smoothScroll = targetScroll;
        scheduler.scheduleNext(renderFrame);
      }
    };

    const renderFrame = () => {
      const delta = smoothClock.tick();

      if (!prefersReduced) {
        elapsed += delta;
      }

      const ambientX = isTouchMobile && !prefersReduced ? Math.sin(elapsed * 0.34) * 0.22 : 0;
      const ambientY = isTouchMobile && !prefersReduced ? Math.cos(elapsed * 0.28) * 0.14 : 0;
      mouseX = THREE.MathUtils.damp(mouseX, targetMouseX + ambientX, 4.2, delta);
      mouseY = THREE.MathUtils.damp(mouseY, targetMouseY + ambientY, 4.2, delta);
      smoothScroll = THREE.MathUtils.damp(smoothScroll, targetScroll, 6.2, delta);

      knotMat.uniforms.uTime.value = elapsed;
      knotMat.uniforms.uScroll.value = smoothScroll;
      pMat.uniforms.uTime.value = elapsed;
      pMat.uniforms.uScroll.value = smoothScroll;

      knotMesh.rotation.y = elapsed * 0.24 + mouseX * 0.36;
      knotMesh.rotation.x = elapsed * 0.14 + mouseY * 0.24;
      wireMesh.rotation.copy(knotMesh.rotation);
      particles.rotation.y = elapsed * 0.18 + mouseX * 0.28;
      particles.rotation.x = elapsed * 0.08 + mouseY * 0.18;

      ringA.rotation.z = 0.22 + elapsed * 0.16;
      ringB.rotation.z = -0.35 - elapsed * 0.12;
      ringC.rotation.x = Math.PI * 0.48 + elapsed * 0.09;

      rootGroup.rotation.y = mouseX * 0.22 - smoothScroll * 0.28;
      rootGroup.rotation.x = mouseY * 0.12 + smoothScroll * 0.14;
      rootGroup.rotation.z = smoothScroll * 0.12;

      // Kinetic spatial dolly: fast opening settle push + scroll-driven dive into the knot
      const introProgress = prefersReduced ? 1 : Math.min(1, elapsed / 1.15);
      const introEase = 1 - Math.pow(1 - introProgress, 3);
      const introPushZ = (1 - introEase) * 1.75;

      const nextFov = 42 + smoothScroll * 10 + (1 - introEase) * 4.5;
      if (Math.abs(camera.fov - nextFov) > 0.05) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
      camera.position.set(
        mouseX * 0.28 + smoothScroll * 0.45,
        -mouseY * 0.18 + smoothScroll * 0.34,
        7.6 + introPushZ - smoothScroll * 3.1,
      );
      camera.lookAt(
        rootGroup.position.x * (0.12 + smoothScroll * 0.32),
        0,
        0,
      );

      if (contextLost) return;
      renderer.render(scene, camera);

      if (isVisible && !document.hidden && !prefersReduced && !contextLost) {
        scheduler.scheduleNext(renderFrame);
      }
    };

    const resumeIfActive = () => {
      if (isVisible && !document.hidden && !prefersReduced && !contextLost) {
        smoothClock.reset();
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
      smoothClock.reset();
      renderFrame();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = Boolean(entry?.isIntersecting);
        if (nextVisible && !isVisible && !document.hidden && !prefersReduced && !contextLost) {
          isVisible = true;
          smoothClock.reset();
          scheduler.scheduleNext(renderFrame);
        } else {
          isVisible = nextVisible;
        }
      },
      { threshold: 0.01 },
    );

    const onVisibility = () => {
      if (!document.hidden) {
        resumeIfActive();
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
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    renderFrame();

    return () => {
      scheduler.stop();
      ro.disconnect();
      io.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrientation);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      disposeObjectTree(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full [contain:paint_layout_style]"
    />
  );
}
