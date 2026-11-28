"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { lerp } from "@/lib/hooks";

export type RingItem = { url: string; ratio: number; accent: string; href: string; title: string };

type Spin = { angle: number; velocity: number; target: number | null };

const vert = /* glsl */ `
  uniform float uTime;
  uniform float uFocus;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    p.z += sin(uv.y * 3.1415) * 0.14 * uFocus;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const frag = /* glsl */ `
  precision highp float;
  uniform sampler2D uTexture;
  uniform vec2 uPlaneSize;
  uniform vec2 uImageSize;
  uniform float uFocus;
  uniform float uSpin;
  uniform vec3 uAccent;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 planeSize, vec2 imageSize) {
    vec2 s = planeSize / imageSize;
    float scale = max(s.x, s.y);
    vec2 size = imageSize * scale;
    vec2 offset = (planeSize - size) * 0.5 / size;
    return uv * planeSize / size - offset;
  }

  void main() {
    vec2 uv = coverUv(vUv, uPlaneSize, uImageSize);
    float split = clamp(abs(uSpin), 0.0, 1.0) * 0.01;
    vec3 col;
    col.r = texture2D(uTexture, uv + vec2(split, 0.0)).r;
    col.g = texture2D(uTexture, uv).g;
    col.b = texture2D(uTexture, uv - vec2(split, 0.0)).b;

    // never tint the work: the artwork reads true, and depth comes from a
    // gentle dim plus a warm edge rather than a colour wash
    col = mix(col * 0.62, col, uFocus);

    vec2 q = abs(vUv - 0.5) * 2.0;
    float corner = 1.0 - smoothstep(0.965, 1.0, max(q.x, q.y));
    float edge = smoothstep(0.93, 1.0, max(q.x, q.y));
    col = mix(col, uAccent, edge * 0.35 * uFocus);

    float a = corner * mix(0.78, 1.0, uFocus);
    gl_FragColor = vec4(col, a);
  }
`;

function Slide({
  item,
  i,
  total,
  spin,
  radius,
}: {
  item: RingItem;
  i: number;
  total: number;
  spin: React.RefObject<Spin>;
  radius: number;
}) {
  const tex = useLoader(THREE.TextureLoader, item.url);
  const group = useRef<THREE.Group>(null);

  useEffect(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
  }, [tex]);

  const h = 2.7;
  const w = Math.min(h * item.ratio, 3.6);
  const step = (Math.PI * 2) / total;

  const uniforms = useMemo(
    () => ({
      uTexture: { value: tex },
      uPlaneSize: { value: new THREE.Vector2(w, h) },
      uImageSize: { value: new THREE.Vector2(tex.image?.width ?? 1, tex.image?.height ?? 1) },
      uFocus: { value: 0 },
      uSpin: { value: 0 },
      uTime: { value: 0 },
      uAccent: { value: new THREE.Color(item.accent) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tex],
  );

  useFrame((_, dt) => {
    const s = spin.current;
    if (!s || !group.current) return;
    const a = i * step + s.angle;
    group.current.position.x = Math.sin(a) * radius;
    group.current.position.z = Math.cos(a) * radius - radius;
    group.current.rotation.y = a;

    const facing = Math.cos(a); // 1 when directly in front
    const focus = Math.max(0, facing);
    uniforms.uFocus.value = lerp(uniforms.uFocus.value, Math.pow(focus, 0.7), 0.12);
    uniforms.uSpin.value = lerp(uniforms.uSpin.value, s.velocity * 6, 0.1);
    uniforms.uTime.value += dt;

    const sc = 0.9 + focus * 0.28;
    group.current.scale.setScalar(lerp(group.current.scale.x, sc, 0.1));
    group.current.position.y = Math.sin(a * 2) * 0.1;
  });

  return (
    <group ref={group}>
      <mesh
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "")}
        onClick={(e) => {
          e.stopPropagation();
          window.location.href = item.href;
        }}
      >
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
    </group>
  );
}

function Driver({ spin, total }: { spin: React.RefObject<Spin>; total: number }) {
  const { gl } = useThree();

  useEffect(() => {
    const el = gl.domElement;
    let dragging = false;
    let lastX = 0;

    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      spin.current.target = null;
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      spin.current.velocity += dx * 0.0022;
    };
    const up = (e: PointerEvent) => {
      dragging = false;
      try {
        el.releasePointerCapture(e.pointerId);
      } catch {}
      el.style.cursor = "grab";
    };
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        spin.current.velocity += e.deltaX * 0.0006;
      }
    };

    el.style.cursor = "grab";
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
    };
  }, [gl, spin]);

  useFrame((_, dt) => {
    const s = spin.current;
    if (!s) return;
    if (s.target !== null) {
      const step = (Math.PI * 2) / total;
      const want = -s.target * step;
      s.angle = lerp(s.angle, want, 0.09);
      s.velocity *= 0.8;
    } else {
      s.angle += s.velocity + dt * 0.055;
      s.velocity *= 0.94;
    }
  });

  return null;
}

export function CarouselCanvas({ items, spin }: { items: RingItem[]; spin: React.RefObject<Spin> }) {
  const radius = Math.max(5.2, items.length * 0.78);
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 42, position: [0, 0.1, 6.6], near: 0.1, far: 80 }}
    >
      <Suspense fallback={null}>
        {items.map((item, i) => (
          <Slide key={item.url} item={item} i={i} total={items.length} spin={spin} radius={radius} />
        ))}
        <Driver spin={spin} total={items.length} />
      </Suspense>
    </Canvas>
  );
}
