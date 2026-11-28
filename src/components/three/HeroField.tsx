"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { lerp } from "@/lib/hooks";

export type HeroItem = { url: string; ratio: number };

type Pointer = { x: number; y: number };

const vert = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  varying vec2 vUv;
  varying float vFade;

  void main() {
    vUv = uv;
    vec3 p = position;
    p.z += sin(uv.x * 3.0 + uTime * 0.45) * 0.09;
    p.y += sin(uv.y * 2.2 + uTime * 0.3) * 0.05;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFade = smoothstep(2.0, 16.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const frag = /* glsl */ `
  precision highp float;
  uniform sampler2D uTexture;
  uniform vec2 uPlaneSize;
  uniform vec2 uImageSize;
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  varying float vFade;

  vec2 coverUv(vec2 uv, vec2 planeSize, vec2 imageSize) {
    vec2 s = planeSize / imageSize;
    float scale = max(s.x, s.y);
    vec2 size = imageSize * scale;
    vec2 offset = (planeSize - size) * 0.5 / size;
    return uv * planeSize / size - offset;
  }

  void main() {
    vec2 uv = coverUv(vUv, uPlaneSize, uImageSize);
    vec4 tex = texture2D(uTexture, uv);
    vec3 col = tex.rgb;

    // push toward the warm house palette so the hero reads as one field
    float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
    vec3 graded = mix(vec3(0.10, 0.045, 0.025), vec3(0.98, 0.76, 0.34), lum);
    col = mix(col, graded, 0.66);

    vec2 c = vUv - 0.5;
    float vig = smoothstep(0.72, 0.18, length(c));
    float a = uOpacity * vig * (1.0 - vFade * 0.9) * tex.a;

    if (a < 0.002) discard;
    gl_FragColor = vec4(col * 0.72, a);
  }
`;

function Card({
  item,
  i,
  total,
  pointer,
  spread,
}: {
  item: HeroItem;
  i: number;
  total: number;
  pointer: React.RefObject<Pointer>;
  spread: number;
}) {
  const tex = useLoader(THREE.TextureLoader, item.url);
  const ref = useRef<THREE.Mesh>(null);

  useEffect(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
  }, [tex]);

  const h = 2.0;
  const w = Math.min(h * item.ratio, 3.6);

  const seed = useMemo(() => {
    const a = (i / total) * Math.PI * 2;
    const r = (3.6 + (i % 3) * 1.25) * spread;
    return {
      a,
      r,
      y: Math.sin(i * 1.9) * 1.9,
      z: -2.2 - (i % 4) * 2.1,
      spin: 0.06 + (i % 3) * 0.015,
      tilt: Math.sin(i * 2.4) * 0.22,
    };
  }, [i, total, spread]);

  const uniforms = useMemo(
    () => ({
      uTexture: { value: tex },
      uPlaneSize: { value: new THREE.Vector2(w, h) },
      uImageSize: { value: new THREE.Vector2(tex.image?.width ?? 1, tex.image?.height ?? 1) },
      uOpacity: { value: 0 },
      uTime: { value: i * 2.1 },
      uScroll: { value: 0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tex],
  );

  useFrame((state, dt) => {
    if (!ref.current) return;
    uniforms.uTime.value += dt;
    uniforms.uOpacity.value = lerp(uniforms.uOpacity.value, 0.72, 0.03);

    const t = state.clock.elapsedTime;
    const a = seed.a + t * seed.spin;
    const p = pointer.current ?? { x: 0, y: 0 };

    ref.current.position.x = lerp(ref.current.position.x, Math.cos(a) * seed.r + p.x * 0.75, 0.05);
    ref.current.position.y = lerp(
      ref.current.position.y,
      seed.y + Math.sin(t * 0.3 + seed.a) * 0.3 - p.y * 0.5,
      0.05,
    );
    ref.current.position.z = seed.z + Math.sin(a) * 1.4;
    ref.current.rotation.y = lerp(ref.current.rotation.y, -p.x * 0.28 + Math.sin(a) * 0.3, 0.05);
    ref.current.rotation.z = seed.tilt + Math.sin(t * 0.2 + seed.a) * 0.04;
    ref.current.rotation.x = lerp(ref.current.rotation.x, p.y * 0.16, 0.05);
  });

  return (
    <mesh ref={ref} position={[Math.cos(seed.a) * seed.r, seed.y, seed.z]}>
      <planeGeometry args={[w, h, 24, 18]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vert}
        fragmentShader={frag}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  );
}

export function HeroField({ items, narrow = false }: { items: HeroItem[]; narrow?: boolean }) {
  const pointer = useRef<Pointer>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: narrow ? 58 : 52, position: [0, 0, narrow ? 11 : 7.5], near: 0.1, far: 60 }}
    >
      <Suspense fallback={null}>
        {items.map((item, i) => (
          <Card
            key={item.url}
            item={item}
            i={i}
            total={items.length}
            pointer={pointer}
            spread={narrow ? 1.45 : 1}
          />
        ))}
      </Suspense>
    </Canvas>
  );
}
