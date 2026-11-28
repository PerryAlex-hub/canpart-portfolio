"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import {
  backdropFragment,
  backdropVertex,
  floorFragment,
  floorVertex,
  panelFragment,
  panelVertex,
  poolFragment,
  poolVertex,
} from "./shaders";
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

const FLOOR_Y = -2.5;
const CAM_Y = -0.55;
const CAM_START = 8.5;
const FOG = new THREE.Color("#0a0705");

/**
 * The hall is laid out from the viewport's aspect ratio.
 *
 * On a landscape screen the artwork lines both walls and you walk between
 * them. On a portrait screen there are no visible walls — side panels fall
 * straight out of the frustum — so the panels move onto the centre line and
 * you approach them head on. Same space, two honest readings of it.
 */
type Layout = {
  narrow: boolean;
  sideX: number;
  rot: number;
  panelH: number;
  maxW: number;
  spacing: number;
};

function layoutFor(aspect: number): Layout {
  const narrow = aspect < 1.12;
  return narrow
    ? { narrow, sideX: 1.0, rot: 0.24, panelH: 2.25, maxW: 2.75, spacing: 7.4 }
    : { narrow, sideX: clamp(1.45 + aspect * 0.95, 2.3, 3.35), rot: 0.34, panelH: 3.35, maxW: 5.0, spacing: 7.2 };
}

function useLayout(): Layout {
  const { size } = useThree();
  return useMemo(() => layoutFor(size.width / Math.max(size.height, 1)), [size.width, size.height]);
}

/* ── Backdrop ─────────────────────────────────────────────────── */

function Backdrop() {
  const { size } = useThree();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uColorA: { value: new THREE.Color("#6e1508") },
      uColorB: { value: new THREE.Color("#f0b429") },
      uIntensity: { value: 0.5 },
    }),
    [],
  );

  useEffect(() => {
    uniforms.uResolution.value.set(size.width, size.height);
  }, [size, uniforms]);

  useFrame((_, dt) => {
    uniforms.uTime.value += dt;
  });

  return (
    <mesh frustumCulled={false} renderOrder={-2}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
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

/* ── Ground ───────────────────────────────────────────────────── */

function Floor({ drive, total }: { drive: React.RefObject<Drive>; total: number }) {
  const { spacing } = useLayout();
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCamZ: { value: 0 },
      uFog: { value: FOG.clone() },
      uGrid: { value: new THREE.Color("#6b4426") },
      uAccent: { value: new THREE.Color("#f0b429") },
    }),
    [],
  );

  useFrame((_, dt) => {
    uniforms.uTime.value += dt;
    const d = drive.current;
    if (d) uniforms.uCamZ.value = CAM_START - d.p * (total - 1) * spacing;
  });

  const length = total * spacing + 90;

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y, -length / 2 + CAM_START]}>
      <planeGeometry args={[52, length]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={floorVertex}
        fragmentShader={floorFragment}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ── One artwork panel, plus its reflection in the floor ──────── */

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
  const L = useLayout();
  const group = useRef<THREE.Group>(null);
  const hoverRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);

  const side = i % 2 === 0 ? 1 : -1;
  const h = L.panelH;
  const w = Math.min(h * item.ratio, L.maxW);
  const x = side * L.sideX;
  const y = FLOOR_Y + h / 2 + 0.12;
  const z = -i * L.spacing;
  const rotY = -side * L.rot;

  const makeUniforms = (reflection: number) => ({
    uTexture: { value: texture },
    uPlaneSize: { value: new THREE.Vector2(w, h) },
    uImageSize: { value: new THREE.Vector2(texture.image?.width ?? 1, texture.image?.height ?? 1) },
    uTime: { value: i * 1.37 },
    uVelocity: { value: 0 },
    uOpacity: { value: 1 },
    uHover: { value: 0 },
    uReveal: { value: 1 },
    uReflection: { value: reflection },
    uFloorY: { value: FLOOR_Y },
    uFog: { value: FOG.clone() },
    uAccent: { value: new THREE.Color(item.accent) },
  });

  const uMain = useMemo(() => makeUniforms(0), [texture]); // eslint-disable-line react-hooks/exhaustive-deps
  const uRefl = useMemo(() => makeUniforms(1), [texture]); // eslint-disable-line react-hooks/exhaustive-deps

  const uPool = useMemo(
    () => ({
      uColor: { value: new THREE.Color(item.accent) },
      uStrength: { value: 0 },
      uFog: { value: FOG.clone() },
    }),
    [item.accent],
  );

  useEffect(() => {
    uMain.uPlaneSize.value.set(w, h);
    uRefl.uPlaneSize.value.set(w, h);
  }, [w, h, uMain, uRefl]);

  useFrame((_, dt) => {
    const d = drive.current;
    if (!d || !group.current) return;

    const camZ = CAM_START - d.p * (total - 1) * L.spacing;
    const sd = z - camZ;
    const focus = clamp(1 - Math.abs(sd) / (L.spacing * 1.3));
    // fade out as a sheet sweeps past the lens so nothing ever walls it off
    const passing = clamp((-sd - 2.4) / 4.6);

    hoverRef.current = lerp(hoverRef.current, hovered ? 1 : 0, 0.12);
    const vel = clamp(d.v * 0.1, -1.3, 1.3);

    uPool.uStrength.value = lerp(uPool.uStrength.value, passing * 0.5, 0.16);

    for (const u of [uMain, uRefl]) {
      u.uTime.value += dt;
      u.uVelocity.value = lerp(u.uVelocity.value, vel, 0.12);
      u.uHover.value = hoverRef.current;
      u.uOpacity.value = lerp(u.uOpacity.value, passing, 0.16);
    }

    const px = d.pointer.x;
    group.current.position.x = lerp(group.current.position.x, x + px * 0.18, 0.05);
    group.current.rotation.y = lerp(group.current.rotation.y, rotY - px * 0.05, 0.05);

    const s = 1 + focus * 0.04 + hoverRef.current * 0.03;
    group.current.scale.setScalar(lerp(group.current.scale.x, s, 0.08));
  });

  return (
    <group ref={group} position={[x, 0, z]} rotation={[0, rotY, 0]}>
      <mesh
        position={[0, y, 0]}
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
        <planeGeometry args={[w, h, 32, 24]} />
        <shaderMaterial
          uniforms={uMain}
          vertexShader={panelVertex}
          fragmentShader={panelFragment}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>

      {/* the light this sheet throws onto the floor */}
      <mesh
        position={[0, FLOOR_Y + 0.012, 0.6]}
        rotation={[-Math.PI / 2, 0, 0]}
        raycast={() => null}
        renderOrder={-1}
      >
        <planeGeometry args={[w * 1.35, 3.4]} />
        <shaderMaterial
          uniforms={uPool}
          vertexShader={poolVertex}
          fragmentShader={poolFragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, 2 * FLOOR_Y - y, 0]} scale={[1, -1, 1]} raycast={() => null}>
        <planeGeometry args={[w, h, 16, 12]} />
        <shaderMaterial
          uniforms={uRefl}
          vertexShader={panelVertex}
          fragmentShader={panelFragment}
          transparent
          depthWrite={false}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ── Camera rig ───────────────────────────────────────────────── */

function Rig({ drive, total }: { drive: React.RefObject<Drive>; total: number }) {
  const { camera, size } = useThree();
  const L = useLayout();

  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    cam.fov = L.narrow ? 62 : 50;
    cam.updateProjectionMatrix();
  }, [camera, L.narrow, size]);

  useFrame(() => {
    const d = drive.current;
    if (!d) return;
    const targetZ = CAM_START - d.p * (total - 1) * L.spacing;
    camera.position.z = lerp(camera.position.z, targetZ, 0.13);
    camera.position.x = lerp(camera.position.x, -d.pointer.x * 0.38, 0.05);
    camera.position.y = lerp(camera.position.y, CAM_Y + d.pointer.y * 0.18, 0.05);
    camera.lookAt(camera.position.x * 0.3, CAM_Y + 0.3, targetZ - 10);
  });

  return null;
}

/* ── Public component ─────────────────────────────────────────── */

export function CorridorCanvas({
  items,
  drive,
  onActivate,
  onHover,
}: {
  items: CorridorItem[];
  drive: React.RefObject<Drive>;
  onActivate: (i: number) => void;
  onHover: (i: number | null) => void;
}) {
  return (
    <Canvas
      frameloop="always"
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      camera={{ fov: 50, near: 0.1, far: 260, position: [0, CAM_Y, CAM_START] }}
      onCreated={({ gl }) => gl.setClearColor("#0a0705", 1)}
    >
      <Backdrop />
      <Suspense fallback={null}>
        <Floor drive={drive} total={items.length} />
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
