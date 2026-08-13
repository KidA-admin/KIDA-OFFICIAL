"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Group, Mesh } from "three";

function BandRing({
  outerR = 1.7,
  innerR = 1.58,
  depth = 0.13,
}: {
  outerR?: number;
  innerR?: number;
  depth?: number;
}) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, innerR, 0, Math.PI * 2, true);
    shape.holes.push(hole);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth,
      curveSegments: 128,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 6,
    });
    geo.translate(0, 0, -depth / 2);
    return geo;
  }, [outerR, innerR, depth]);

  return (
    <mesh geometry={geometry} castShadow>
      <meshPhysicalMaterial
        color="#e8e8ec"
        metalness={1}
        roughness={0.22}
        clearcoat={0.5}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

function Scene() {
  const sphereSpin = useRef<Group>(null);
  const ring1 = useRef<Group>(null);
  const ring2 = useRef<Group>(null);
  const ring3 = useRef<Group>(null);
  const orbitDot = useRef<Mesh>(null);
  const dotAngle = useRef(0);
  const ORBIT_R = 2.0;
  const RING_SPIN_SPEED = 0.4;

  useFrame((_, delta) => {
    if (sphereSpin.current) sphereSpin.current.rotation.y += delta * 1.2;
    if (ring1.current) ring1.current.rotation.y += delta * 0.45;
    // Ring 2 & 3 both rotate around the shared intersection axis (tilted-frame X)
    // → both planes tilt around X but still contain X → intersection stays fixed
    if (ring2.current) ring2.current.rotation.x += delta * RING_SPIN_SPEED;
    if (ring3.current) ring3.current.rotation.x -= delta * 0.35;
    // Orbiting blue dot along the outer circle — speed matches ring 2's spin
    if (orbitDot.current) {
      dotAngle.current += delta * RING_SPIN_SPEED;
      orbitDot.current.position.x = Math.cos(dotAngle.current) * ORBIT_R;
      orbitDot.current.position.y = Math.sin(dotAngle.current) * ORBIT_R;
    }
  });

  return (
    <group>
      {/* Sphere at its original tilt — independent of rings */}
      <group rotation={[-Math.PI / 6, 0, Math.PI / 6]}>
        <group ref={sphereSpin}>
          <mesh receiveShadow castShadow>
            <sphereGeometry args={[0.75, 128, 128]} />
            <meshPhysicalMaterial
              color="#f4f2ee"
              metalness={0.1}
              roughness={0.28}
              clearcoat={0.65}
              clearcoatRoughness={0.12}
              sheen={0.6}
              sheenColor="#e8e2f0"
              sheenRoughness={0.4}
              iridescence={0.25}
              iridescenceIOR={1.4}
              iridescenceThicknessRange={[100, 400]}
            />
          </mesh>
          {/* Blue equator — tilted 20° from perpendicular so spin is visibly wobbling */}
          <mesh rotation={[Math.PI / 2, 0, 0.35]}>
            <torusGeometry args={[0.752, 0.007, 8, 200]} />
            <meshStandardMaterial
              color="#0050f0"
              emissive="#0050f0"
              emissiveIntensity={0.3}
              roughness={0.4}
            />
          </mesh>

        </group>
      </group>

      {/* Ring 2 & 3 in their own frame — this frame's local X = the fixed intersection direction.
          Rotation aims X toward lower-right of screen (about 4-5 o'clock). */}
      <group rotation={[0, -Math.PI / 2.6, -Math.PI / 14]}>
        {/* Ring 2: XY plane (contains local X) — rotates around local X → plane tilts but keeps X */}
        <group ref={ring2}>
          <BandRing outerR={1.77} innerR={1.65} depth={0.16} />
        </group>

        {/* Ring 3: XZ plane (also contains local X) — rotates around local X too */}
        <group ref={ring3}>
          <group rotation={[Math.PI / 2, 0, 0]}>
            <BandRing outerR={1.77} innerR={1.65} depth={0.16} />
          </group>
        </group>

        {/* Blue jewel + dark bezel — sits OUTSIDE the ring surface at intersection */}
        <group position={[1.9, 0, 0]}>
          {/* Dark metallic bezel/socket surrounding the jewel */}
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.1, 0.035, 28, 100]} />
            <meshPhysicalMaterial
              color="#111114"
              metalness={0.9}
              roughness={0.3}
              clearcoat={0.6}
              clearcoatRoughness={0.15}
            />
          </mesh>
          {/* Blue jewel */}
          <mesh>
            <sphereGeometry args={[0.07, 48, 48]} />
            <meshPhysicalMaterial
              color="#0040dd"
              metalness={0.35}
              roughness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.05}
              emissive="#0030aa"
              emissiveIntensity={0.15}
            />
          </mesh>
        </group>
      </group>

      {/* Ring 1: smallest, innermost — separate own tilt & axis */}
      <group ref={ring1}>
        <group rotation={[0.8, 1.8, 0.3]}>
          <BandRing outerR={1.51} innerR={1.4} depth={0.14} />
        </group>
      </group>

      {/* Outer blue orbit circle + dot moving along it at ring 2's spin speed */}
      <group>
        <mesh>
          <torusGeometry args={[ORBIT_R, 0.008, 8, 220]} />
          <meshStandardMaterial
            color="#0050f0"
            emissive="#0050f0"
            emissiveIntensity={0.7}
            roughness={0.4}
          />
        </mesh>
        <mesh ref={orbitDot} position={[ORBIT_R, 0, 0]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshStandardMaterial
            color="#0050f0"
            emissive="#0050f0"
            emissiveIntensity={1}
            metalness={0.3}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function AtomOrbit() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.8], fov: 42 }}
      gl={{ antialias: true, alpha: true, premultipliedAlpha: false }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.28} />
      {/* Main key light — creates strong shading gradient across sphere */}
      <directionalLight
        position={[4, 5, 4]}
        intensity={1.8}
        color="#ffffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-3}
        shadow-camera-right={3}
        shadow-camera-top={3}
        shadow-camera-bottom={-3}
        shadow-bias={-0.0005}
      />
      {/* Cool fill from opposite side — softens shadow side */}
      <directionalLight position={[-4, 3, -3]} intensity={0.55} color="#a8c0ff" />
      {/* Bottom-back rim light — carves the sphere silhouette for extra 3D pop */}
      <directionalLight position={[-2, -3, -4]} intensity={0.7} color="#ffd8b0" />
      {/* Top rim light — highlights the crown */}
      <spotLight position={[0, 5, 2]} intensity={0.9} angle={0.6} penumbra={0.7} color="#ffffff" />

      <Suspense fallback={null}>
        <Environment background={false} resolution={256}>
          <Lightformer
            intensity={3}
            position={[0, 5, -5]}
            scale={[10, 10, 1]}
            color="#ffffff"
          />
          <Lightformer
            intensity={2}
            position={[-5, 2, 3]}
            rotation-y={Math.PI / 2}
            scale={[10, 6, 1]}
            color="#ffffff"
          />
          <Lightformer
            intensity={2}
            position={[5, 2, 3]}
            rotation-y={-Math.PI / 2}
            scale={[10, 6, 1]}
            color="#ffffff"
          />
          <Lightformer
            intensity={1.5}
            position={[0, -5, 3]}
            rotation-x={-Math.PI / 2}
            scale={[10, 6, 1]}
            color="#e0e8ff"
          />
        </Environment>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
