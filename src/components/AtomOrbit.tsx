"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Group } from "three";

function useBrushedMetalTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const context = canvas.getContext("2d");
    if (!context) return null;

    context.fillStyle = "#bfc0c2";
    context.fillRect(0, 0, canvas.width, canvas.height);

    // Deterministic, tightly spaced hairlines create a brushed-metal response
    // without loading a low-resolution bitmap.
    let seed = 4187;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (let index = 0; index < 1100; index += 1) {
      const y = random() * canvas.height;
      const light = random() > 0.52;
      const opacity = 0.035 + random() * 0.16;
      context.beginPath();
      context.moveTo(-32, y);
      context.lineTo(canvas.width + 32, y + (random() - 0.5) * 1.2);
      context.lineWidth = 0.25 + random() * 0.9;
      context.strokeStyle = light
        ? `rgba(255,255,255,${opacity})`
        : `rgba(35,37,42,${opacity})`;
      context.stroke();
    }

    const brushed = new THREE.CanvasTexture(canvas);
    brushed.wrapS = THREE.RepeatWrapping;
    brushed.wrapT = THREE.RepeatWrapping;
    brushed.repeat.set(2.5, 2.5);
    brushed.center.set(0.5, 0.5);
    brushed.rotation = -0.38;
    brushed.anisotropy = 8;
    brushed.colorSpace = THREE.NoColorSpace;
    brushed.needsUpdate = true;
    return brushed;
  }, []);

  useEffect(() => () => texture?.dispose(), [texture]);
  return texture;
}

function BandRing({
  outerR = 1.7,
  innerR = 1.58,
  depth = 0.13,
}: {
  outerR?: number;
  innerR?: number;
  depth?: number;
}) {
  const brushedTexture = useBrushedMetalTexture();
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
        attach="material-0"
        color="#3a3d43"
        metalness={0.56}
        roughness={0.72}
        roughnessMap={brushedTexture ?? undefined}
        bumpMap={brushedTexture ?? undefined}
        bumpScale={0.025}
        clearcoat={0.03}
        clearcoatRoughness={0.82}
      />
      <meshPhysicalMaterial
        attach="material-1"
        color="#1c1f24"
        metalness={0.54}
        roughness={0.74}
        roughnessMap={brushedTexture ?? undefined}
        bumpMap={brushedTexture ?? undefined}
        bumpScale={0.02}
        clearcoat={0.02}
        clearcoatRoughness={0.84}
      />
    </mesh>
  );
}

function Scene() {
  const sphereSpin = useRef<Group>(null);
  const ringA = useRef<Group>(null);
  const ringB = useRef<Group>(null);
  const ringC = useRef<Group>(null);

  useFrame((_, delta) => {
    if (sphereSpin.current) sphereSpin.current.rotation.y += delta * 0.45;
    if (ringA.current) {
      ringA.current.rotation.x += delta * 0.34;
    }
    if (ringB.current) {
      // Match ring A's speed so their perpendicular star angle never closes.
      ringB.current.rotation.x += delta * 0.34;
    }
    if (ringC.current) {
      ringC.current.rotation.x += delta * 0.32;
    }
  });

  return (
    <group rotation={[0, -0.12, 0]}>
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

      {/* Every ribbon completes a continuous turn. The two large ribbons
          share a speed so their perpendicular star angle stays intact. */}
      <group rotation={[0, -Math.PI / 2.6, -Math.PI / 14]}>
        <group ref={ringA}>
          <BandRing outerR={1.77} innerR={1.61} depth={0.16} />
        </group>

        <group ref={ringB}>
          <group rotation={[Math.PI / 2, 0, 0]}>
            <BandRing outerR={1.77} innerR={1.61} depth={0.16} />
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

      {/* Keep the initial tilt separate from the animated local axis so this
          ribbon makes a clean, continuous 360-degree turn. */}
      <group rotation={[0.8, 1.8, 0.3]}>
        <group ref={ringC}>
          <BandRing outerR={1.51} innerR={1.36} depth={0.14} />
        </group>
      </group>
    </group>
  );
}

export default function AtomOrbit() {
  return (
    <Canvas
      shadows
      dpr={[1.5, 2.5]}
      camera={{ position: [0, 0, 5.8], fov: 42 }}
      gl={{ antialias: true, alpha: true, premultipliedAlpha: false }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.34} />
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
