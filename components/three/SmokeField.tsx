"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";

/**
 * Volumetric-feeling smoke as a full-screen quad with curl-noise fbm.
 * Reacts to mouse position and scroll (via uniforms updated externally).
 */

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.999, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uMouse;
  uniform vec2  uMouseLag;
  uniform float uScroll;
  uniform vec2  uRes;
  uniform vec3  uColorDeep;
  uniform vec3  uColorWarm;
  uniform vec3  uColorSpark;

  varying vec2 vUv;

  // 2D simplex noise — Ashima
  vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }
  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                       -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
            + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m; m = m*m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.62;
    mat2 r = mat2(0.86, -0.5, 0.5, 0.86);
    // Reduced to 2 octaves for FPS — still reads as soft volumetric smoke
    for (int i = 0; i < 2; i++) {
      v += a * snoise(p);
      p = r * p * 2.07;
      a *= 0.55;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = vec2(uv.x * aspect, uv.y);

    // Single-stage domain warp (was double — too expensive for fullscreen quad)
    vec2 q;
    q.x = fbm(p * 1.4 + vec2(0.0,  uTime * 0.06));
    q.y = fbm(p * 1.4 + vec2(3.1, -uTime * 0.05));

    // mouse + scroll influence
    vec2 mInf = (uMouseLag - 0.5) * vec2(aspect, 1.0) * 0.55;
    vec2 sInf = vec2(0.0, uScroll * 0.35);

    float n = fbm(p * 1.9 + q + mInf + sInf);
    n = smoothstep(-0.55, 0.8, n);

    // bottom-up rising
    float rise = smoothstep(-0.05, 0.85, uv.y);

    // pool of warmth behind the centered composition
    vec2 warmAnchor = vec2(0.5 * aspect, 0.48);
    float toWarm = distance(vec2(uv.x * aspect, uv.y), warmAnchor);
    float warmth = smoothstep(0.95, 0.0, toWarm);

    // colour grading
    vec3 col = mix(uColorDeep, uColorWarm, smoothstep(0.25, 0.85, n) * warmth);
    col = mix(col, uColorSpark, smoothstep(0.7, 1.0, n) * warmth * 0.45);

    // alpha: thicker bottom-middle, thinner edges
    float density = n * mix(0.4, 0.95, rise);
    float edgeFalloff = smoothstep(1.05, 0.35, length((uv - vec2(0.5)) * vec2(1.0, 1.3)));
    float a = density * edgeFalloff * 0.85;

    // add gentle vignette
    a *= smoothstep(1.4, 0.4, length(uv - 0.5));

    // gentle thinning around the centered warm pool so smoke breathes behind text
    float centerLift = smoothstep(0.15, 0.7, toWarm);
    a *= mix(0.72, 1.0, centerLift);

    gl_FragColor = vec4(col, a);
  }
`;

export function SmokeField({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const mouseTarget = useRef(new THREE.Vector2(0.5, 0.4));
  const mouseLag = useRef(new THREE.Vector2(0.5, 0.4));
  const { size, viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.4) },
      uMouseLag: { value: new THREE.Vector2(0.5, 0.4) },
      uScroll: { value: 0 },
      uRes: { value: new THREE.Vector2(size.width, size.height) },
      uColorDeep: { value: new THREE.Color("#1a0f23") }, // plum-900
      uColorWarm: { value: new THREE.Color("#6e2d11") }, // ember-700
      uColorSpark: { value: new THREE.Color("#ffc58a") }, // ember-300
    }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );

  // Mount mouse listener
  useFrame((state, dt) => {
    if (!matRef.current) return;
    const u = matRef.current.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    u.uRes.value.set(state.size.width, state.size.height);
    // lag mouse for smooth response
    mouseLag.current.x += (mouseTarget.current.x - mouseLag.current.x) * Math.min(1, dt * 4);
    mouseLag.current.y += (mouseTarget.current.y - mouseLag.current.y) * Math.min(1, dt * 4);
    u.uMouse.value.copy(mouseTarget.current);
    u.uMouseLag.value.copy(mouseLag.current);
    u.uScroll.value = scrollRef.current;
  });

  // Use document-level mouse for hero-wide responsiveness
  useMemo(() => {
    if (typeof window === "undefined") return;
    const onMove = (e: MouseEvent) => {
      mouseTarget.current.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertex}
        fragmentShader={fragment}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.NormalBlending}
      />
    </mesh>
  );
}
