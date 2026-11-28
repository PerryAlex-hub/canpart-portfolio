"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { backdropFragment, backdropVertex, planeFragment, planeVertex } from "./shaders";
import { clamp, lerp } from "@/lib/hooks";

export type CorridorItem = {
  url: string;
  ratio: number;
  title: string;
  index: string;
  discipline: string;
  accent: string;
  href: string;
};

type Drive = { p: number; v: number; pointer: { x: number; y: number } };

const SPACING = 5.9;
const CAM_START = 7.2;
const PLANE_H = 2.45;

/* ── Backdrop ─────────────────────────────────────────────────── */

function Backdrop({ colors }: { colors: [string, string, string] }) {
  const { size } = useThree();
  const mat = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uColorA: { value: new THREE.Color(colors[0]) },
      uColorB: { value: new THREE.Color(colors[1]) },
      uColorC: { value: new THREE.Color(colors[2]) },
      uIntensity: { value: 0.22 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useEffect(() => {
    uniforms.uColorA.value.set(colors[0]);
    uniforms.uColorB.value.set(colors[1]);
    uniforms.uColorC.value.set(colors[2]);
  }, [colors, uniforms]);

  useEffect(() => {
    uniforms.uResolution.value.set(size.width, size.height);
  }, [size, uniforms]);

  useFrame((_, dt) => {
    uniforms.uTime.value += dt;
  });

  return (
    <mesh frustumCulled={false} renderOrder={-1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={backdropVertex}
        fragmentShader={backdropFragment}
        depthWrite={false}
        depthTest={false}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ── One artwork plane ────────────────────────────────────────── */

function Panel({
  item,
  i,
  total,
  drive,
  onActivate,
  onHover,
}: {
  item: CorridorItem;
  i: number;
  total: number;
  drive: React.RefObject<Drive>;
  onActivate: (i: number) => void;
  onHover: (i: number | null) => void;
}) {
  const texture = useLoader(THREE.TextureLoader, item.url);
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const hoverRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
  }, [texture]);

  const w = Math.min(PLANE_H * item.ratio, 4.1);
  const h = w / item.ratio;

  // Deterministic, musical placement: a slow double-helix down the corridor.
  const { x, y, rz, ry } = useMemo(() => {
    const a = i * 0.86;
    // keep a clear tunnel down the middle: push each plane off-axis
    const side = i % 2 === 0 ? 1 : -1;
    const swing = 0.62 + Math.abs(Math.sin(a * 1.4)) * 0.38;
    return {
      x: side * (1.9 + swing * 1.05),
      y: Math.cos(a * 0.92) * 1.15 + Math.sin(a * 1.7) * 0.2,
      rz: Math.sin(a * 1.3) * 0.035,
      ry: -side * 0.26,
    };
  }, [i]);

  const z = -i * SPACING;

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uPlaneSize: { value: new THREE.Vector2(w, h) },
      uImageSize: { value: new THREE.Vector2(texture.image?.width ?? 1, texture.image?.height ?? 1) },
      uTime: { value: i * 1.37 },
      uVelocity: { value: 0 },
      uBend: { value: 9.5 },
      uFocus: { value: 0 },
      uHover: { value: 0 },
      uOpacity: { value: 0 },
      uReveal: { value: 0 },
      uTint: { value: new THREE.Color("#8fa8c4") },
      uGrayscale: { value: 0 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [texture],
  );

  useFrame((_, dt) => {
    const d = drive.current;
    if (!d || !group.current || !mat.current) return;

    const camZ = CAM_START - d.p * (total - 1) * SPACING;
    const sd = z - camZ; // negative = ahead of the camera
    const dist = Math.abs(sd);
    const focus = clamp(1 - dist / (SPACING * 1.15));
    // fade out as a plane sweeps past, so nothing ever walls off the lens
    const passing = clamp((-sd - 0.4) / 2.6);

    const u = uniforms;
    u.uTime.value += dt;
    u.uVelocity.value = lerp(u.uVelocity.value, clamp(d.v * 0.11, -1.4, 1.4), 0.12);
    hoverRef.current = lerp(hoverRef.current, hovered ? 1 : 0, 0.12);
    u.uHover.value = hoverRef.current;
    u.uFocus.value = focus;
    u.uGrayscale.value = lerp(u.uGrayscale.value, 0.82 - focus * 0.8, 0.1);
    u.uReveal.value = lerp(u.uReveal.value, 1, 0.055);
    u.uOpacity.value = lerp(u.uOpacity.value, passing, 0.18);

    // parallax sway driven by the pointer, stronger when near the camera
    const px = d.pointer.x;
    const py = d.pointer.y;
    group.current.position.x = lerp(group.current.position.x, x + px * 0.42 * (0.35 + focus), 0.06);
    group.current.position.y = lerp(group.current.position.y, y - py * 0.3 * (0.35 + focus), 0.06);
    group.current.rotation.y = lerp(group.current.rotation.y, ry - px * 0.08, 0.06);
    group.current.rotation.x = lerp(group.current.rotation.x, py * 0.05, 0.06);
    group.current.rotation.z = lerp(group.current.rotation.z, rz + d.v * 0.0022, 0.08);

    const s = 1 + focus * 0.085 + hoverRef.current * 0.05;
    group.current.scale.setScalar(lerp(group.current.scale.x, s, 0.08));
  });

  return (
    <group ref={group} position={[x, y, z]}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(i);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          onActivate(i);
        }}
      >
        <planeGeometry args={[w, h, 40, 28]} />
        <shaderMaterial
          ref={mat}
          uniforms={uniforms}
          vertexShader={planeVertex}
          fragmentShader={planeFragment}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ── Rig ──────────────────────────────────────────────────────── */

function Rig({ drive, total }: { drive: React.RefObject<Drive>; total: number }) {
  const { camera } = useThree();

  useFrame(() => {
    const d = drive.current;
    if (!d) return;
    const targetZ = CAM_START - d.p * (total - 1) * SPACING;
    camera.position.z = lerp(camera.position.z, targetZ, 0.14);
    camera.position.x = lerp(camera.position.x, -d.pointer.x * 0.5, 0.05);
    camera.position.y = lerp(camera.position.y, d.pointer.y * 0.38, 0.05);
    camera.rotation.z = lerp(camera.rotation.z, d.v * 0.0015, 0.06);
    camera.lookAt(camera.position.x * 0.35, camera.position.y * 0.35, targetZ - 6);
  });

  return null;
}

function Dust({ drive }: { drive: React.RefObject<Drive> }) {
  const ref = useRef<THREE.Points>(null);
  const count = 420;

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = -Math.random() * 160 + 6;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.z += dt * 0.012;
    const d = drive.current;
    if (d) ref.current.position.x = -d.pointer.x * 0.9;
  });

  return (
    <points ref={ref} geometry={geo} frustumCulled={false}>
      <pointsMaterial
        size={0.028}
        color="#8fd9f2"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ── Public component ─────────────────────────────────────────── */

export function CorridorCanvas({
  items,
  drive,
  colors,
  onActivate,
  onHover,
}: {
  items: CorridorItem[];
  drive: React.RefObject<Drive>;
  colors: [string, string, string];
  onActivate: (i: number) => void;
  onHover: (i: number | null) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      camera={{ fov: 46, near: 0.1, far: 220, position: [0, 0, CAM_START] }}
      onCreated={({ gl }) => {
        gl.setClearColor("#04060c", 1);
      }}
    >
      <Backdrop colors={colors} />
      <Suspense fallback={null}>
        <fog attach="fog" args={["#04060c", 10, 42]} />
        <Dust drive={drive} />
        {items.map((item, i) => (
          <Panel
            key={item.url + i}
            item={item}
            i={i}
            total={items.length}
            drive={drive}
            onActivate={onActivate}
            onHover={onHover}
          />
        ))}
        <Rig drive={drive} total={items.length} />
      </Suspense>
    </Canvas>
  );
}
