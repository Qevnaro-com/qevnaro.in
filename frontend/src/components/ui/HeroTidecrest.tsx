import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VERT = /* glsl */ `
uniform float uTime;
uniform vec2 uPointer;
uniform float uPointerStrength;

out vec3 vWorldPos;
out vec3 vNormal;
out float vHeight;
out float vRidge;
out float vDist;
out float vPtrGlow;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

/* 3-octave ridged fBm for sharp, flowing Tidecrest silhouettes at low vertex cost */
float ridgedFbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.56;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 3; i++) {
    float n = noise(p);
    float ridge = 1.0 - abs(2.0 * n - 1.0);
    ridge = ridge * sqrt(ridge);
    sum += amp * ridge;
    p = rot * p * 2.05 + vec2(1.7, 3.1);
    amp *= 0.48;
  }
  return sum;
}

vec3 evalTerrain(vec2 xz) {
  float t = uTime * 0.27;

  float swell1 = sin(xz.x * 0.23 + xz.y * 0.15 + t) * 0.54;
  float swell2 = cos(xz.x * 0.14 - xz.y * 0.26 - t * 0.82) * 0.42;

  vec2 q = vec2(
    ridgedFbm(xz * 0.115 + vec2(t * 0.2, -t * 0.13)),
    ridgedFbm(xz * 0.115 + vec2(4.2 - t * 0.15, 1.9 + t * 0.17))
  );
  float ridges = ridgedFbm(xz * 0.175 + q * 1.1 - vec2(0.0, t * 0.22));

  float sideLift = 0.42 * smoothstep(2.2, 15.5, abs(xz.x));

  vec2 ptrXZ = vec2(uPointer.x * 11.5, -uPointer.y * 6.5);
  float dPtr = length(xz - ptrXZ);
  float ptrMask = exp(-dPtr * dPtr * 0.08) * uPointerStrength;
  float ripple = ptrMask * (0.52 + 0.18 * sin(dPtr * 1.75 - uTime * 2.9));

  float h = swell1 + swell2 + (ridges - 0.54) * 2.25 + sideLift + ripple;
  return vec3(h, ridges, ptrMask);
}

void main() {
  vec4 baseWorld = modelMatrix * vec4(position, 1.0);
  vec3 res = evalTerrain(baseWorld.xz);
  float h = res.x;

  float eps = 0.16;
  float hx = evalTerrain(baseWorld.xz + vec2(eps, 0.0)).x;
  float hz = evalTerrain(baseWorld.xz + vec2(0.0, eps)).x;
  vec3 worldNormal = normalize(vec3(h - hx, eps, h - hz));

  baseWorld.y += h;

  vWorldPos = baseWorld.xyz;
  vNormal = worldNormal;
  vHeight = h;
  vRidge = res.y;
  vPtrGlow = res.z;

  vec4 mvPos = viewMatrix * baseWorld;
  vDist = -mvPos.z;
  gl_Position = projectionMatrix * mvPos;
}
`;

const FRAG = /* glsl */ `
precision highp float;

uniform float uTime;
uniform vec3 uCamPos;

in vec3 vWorldPos;
in vec3 vNormal;
in float vHeight;
in float vRidge;
in float vDist;
in float vPtrGlow;

out vec4 fragColor;

void main() {
  // Fragment-level capillary micro-ripples give silky detail without extra vertices
  float rt = uTime * 0.85;
  float rx = sin(vWorldPos.x * 3.1 + vWorldPos.z * 1.9 + rt) * cos(vWorldPos.z * 2.7 - rt * 0.7);
  float rz = cos(vWorldPos.z * 3.4 - vWorldPos.x * 1.6 - rt * 0.8) * sin(vWorldPos.x * 2.4 + rt * 0.5);
  vec3 N = normalize(vNormal + vec3(rx * 0.055, 0.0, rz * 0.055));
  vec3 V = normalize(uCamPos - vWorldPos);

  // Light editorial Tidecrest palette (#FAFAF7 canvas harmony)
  vec3 canvas    = vec3(0.980, 0.980, 0.969); // #FAFAF7
  vec3 trough    = vec3(0.812, 0.858, 0.949); // deep misty periwinkle trough
  vec3 slopeCol  = vec3(0.953, 0.961, 0.984); // luminous sunlit slope
  vec3 crestBlue = vec3(0.192, 0.459, 0.996); // #3175FE Qevnaro blue
  vec3 crestCyan = vec3(0.220, 0.741, 0.973); // #38BDF8 sky cyan glint
  vec3 navyInk   = vec3(0.047, 0.114, 0.282); // #0C1D48 Qevnaro navy

  vec3 L = normalize(vec3(0.55, 0.76, 0.40));
  float diff = clamp(dot(N, L), 0.0, 1.0);
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 54.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.9);

  float heightFactor = smoothstep(-1.15, 1.45, vHeight);
  vec3 col = mix(trough, slopeCol, smoothstep(0.12, 0.88, diff * 0.72 + heightFactor * 0.52));

  // Ridge crest color + Fresnel rim + crisp sun glint
  float crestMask = smoothstep(0.52, 1.02, vRidge * 0.80 + heightFactor * 0.44);
  col = mix(col, mix(crestBlue, crestCyan, 0.42), crestMask * 0.30);
  col += mix(crestBlue, crestCyan, 0.65) * fresnel * (0.24 + vPtrGlow * 0.22);
  col += vec3(0.80, 0.91, 1.0) * spec * (0.48 + crestMask * 0.35);

  // Dual-scale anti-aliased topographic contours via screen-space derivatives
  float detailFade = 1.0 - smoothstep(10.5, 27.5, vDist);

  float majorCoord = vHeight * 4.8;
  float majorDist = abs(fract(majorCoord - 0.5) - 0.5) / max(fwidth(majorCoord), 0.0001);
  float majorLine = 1.0 - smoothstep(0.0, 1.35, majorDist);

  float minorCoord = vHeight * 14.4;
  float minorDist = abs(fract(minorCoord - 0.5) - 0.5) / max(fwidth(minorCoord), 0.0001);
  float minorLine = 1.0 - smoothstep(0.0, 1.15, minorDist);

  // Fine architectural longitudinal mesh
  vec2 gCoord = vWorldPos.xz * 0.85;
  vec2 gDist = abs(fract(gCoord - 0.5) - 0.5) / max(fwidth(gCoord), 0.0001);
  float grid = 1.0 - smoothstep(0.0, 1.2, min(gDist.x, gDist.y));

  vec3 lineColor = mix(navyInk, crestBlue, crestMask);
  col = mix(col, lineColor, majorLine * (0.17 + 0.24 * crestMask) * detailFade);
  col = mix(col, lineColor, minorLine * (0.055 + 0.06 * crestMask) * detailFade);
  col = mix(col, navyInk, grid * 0.048 * detailFade);

  // Atmospheric horizon & near-camera haze into #FAFAF7
  float farFog = smoothstep(10.5, 31.5, vDist);
  float nearFog = 1.0 - smoothstep(1.4, 4.6, vDist);
  float fog = clamp(max(farFog, nearFog * 0.52), 0.0, 1.0);
  col = mix(col, canvas, fog);

  fragColor = vec4(col, 1.0);
}
`;

/**
 * Tidecrest-inspired procedural Three.js 3D terrain & cresting wave background,
 * tailored to Qevnaro's #FAFAF7 light editorial canvas.
 */
export const HeroTidecrest: React.FC<{ className?: string }> = ({ className = '' }) => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const canvas = renderer.domElement;
    canvas.className = 'relative z-10 block h-full w-full';
    host.appendChild(canvas);

    const onLost = (e: Event) => {
      e.preventDefault();
      canvas.hidden = true;
    };
    const onRestored = () => {
      canvas.hidden = false;
    };
    canvas.addEventListener('webglcontextlost', onLost);
    canvas.addEventListener('webglcontextrestored', onRestored);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.innerWidth < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.1 : 1.35));
    renderer.setClearColor(0xfafaf7, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    const baseCam = new THREE.Vector3(0, 3.15, 11.4);
    const lookTarget = new THREE.Vector3(0, 0.25, -4.0);
    camera.position.copy(baseCam);
    camera.lookAt(lookTarget);

    const segX = mobile ? 90 : 136;
    const segY = mobile ? 65 : 96;
    const geometry = new THREE.PlaneGeometry(44, 34, segX, segY);
    geometry.rotateX(-Math.PI / 2);

    const uniforms = {
      uTime: { value: 6.0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPointerStrength: { value: 0 },
      uCamPos: { value: camera.position.clone() },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      glslVersion: THREE.GLSL3,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, -1.15, -2.5);
    scene.add(mesh);

    const ptr = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };

    const renderFrame = (elapsed: number) => {
      uniforms.uTime.value = reduce ? 6.0 : elapsed + 6.0;
      uniforms.uPointer.value.set(ptr.x, ptr.y);
      uniforms.uPointerStrength.value = ptr.s;

      camera.position.x = baseCam.x + ptr.x * 0.65;
      camera.position.y = baseCam.y + ptr.y * 0.28;
      camera.lookAt(lookTarget);
      uniforms.uCamPos.value.copy(camera.position);

      renderer.render(scene, camera);
    };

    const resize = () => {
      const w = Math.max(2, host.clientWidth);
      const h = Math.max(2, host.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reduce) renderFrame(0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      if (!r.width || !r.height) return;
      ptr.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ptr.ty = -(((e.clientY - r.top) / r.height) * 2 - 1);
      ptr.ts = 1;
    };
    const onLeave = () => {
      ptr.ts = 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(host);

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      ptr.x += (ptr.tx - ptr.x) * 0.055;
      ptr.y += (ptr.ty - ptr.y) * 0.055;
      ptr.s += (ptr.ts - ptr.s) * 0.05;
      renderFrame((now - start) / 1000);
    };

    if (reduce) renderFrame(0);
    else raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (canvas.parentNode === host) host.removeChild(canvas);
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_75%,#dce6fa_0%,#eef2fb_38%,#FAFAF7_76%)] ${className}`}
    >
      <div className="bg-grid absolute inset-0 opacity-45" />
    </div>
  );
};

export default HeroTidecrest;
