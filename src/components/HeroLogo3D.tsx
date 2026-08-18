"use client";

import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import type { Group } from "three";

const LOGO_URL = "/kid-a-logo-vector.svg";

function LogoGroup() {
  const data = useLoader(SVGLoader, LOGO_URL);

  const geometry = useMemo(() => {
    const shapes: THREE.Shape[] = [];
    data.paths.forEach((path) => {
      SVGLoader.createShapes(path).forEach((s) => shapes.push(s));
    });

    const geo = new THREE.ExtrudeGeometry(shapes, {
      depth: 180,
      bevelEnabled: true,
      bevelThickness: 10,
      bevelSize: 8,
      bevelSegments: 5,
      curveSegments: 24,
    });

    // SVG Y grows downward → flip so glyphs stand upright in 3D.
    geo.scale(1, -1, 1);
    geo.computeBoundingBox();
    const b = geo.boundingBox!;
    const cx = (b.min.x + b.max.x) / 2;
    const cy = (b.min.y + b.max.y) / 2;
    const cz = (b.min.z + b.max.z) / 2;
    geo.translate(-cx, -cy, -cz);
    // Normalize width leaves headroom for Y-axis rotation (letters swing wider than static width).
    const width = b.max.x - b.min.x;
    const s = 2.0 / width;
    geo.scale(s, s, s);
    geo.computeVertexNormals();
    return geo;
  }, [data]);

  const spin = useRef<Group>(null);
  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.y += delta * 0.55;
  });

  return (
    <group ref={spin}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#141418"
          metalness={0.85}
          roughness={0.28}
          clearcoat={0.7}
          clearcoatRoughness={0.12}
          reflectivity={0.6}
        />
      </mesh>
    </group>
  );
}

export default function HeroLogo3D() {
  return (
    <Canvas
      dpr={[1, 2]}
      shadows
      camera={{ position: [0, 0, 4.2], fov: 40 }}
      gl={{ antialias: true, alpha: true, premultipliedAlpha: false }}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[3.5, 4, 4]}
        intensity={2}
        color="#ffffff"
        castShadow
      />
      <directionalLight position={[-4, 2, -2]} intensity={0.5} color="#a8c0ff" />
      <spotLight
        position={[0, 5, 3]}
        intensity={0.9}
        angle={0.7}
        penumbra={0.6}
        color="#ffffff"
      />

      <Suspense fallback={null}>
        <Environment background={false} resolution={256}>
          <Lightformer
            intensity={3}
            position={[0, 4, -4]}
            scale={[10, 8, 1]}
            color="#ffffff"
          />
          <Lightformer
            intensity={2}
            position={[-5, 2, 2]}
            rotation-y={Math.PI / 2}
            scale={[10, 6, 1]}
            color="#ffffff"
          />
          <Lightformer
            intensity={2}
            position={[5, 2, 2]}
            rotation-y={-Math.PI / 2}
            scale={[10, 6, 1]}
            color="#ffffff"
          />
          <Lightformer
            intensity={1.4}
            position={[0, -4, 3]}
            rotation-x={-Math.PI / 2}
            scale={[10, 6, 1]}
            color="#e0e8ff"
          />
        </Environment>
        <LogoGroup />
      </Suspense>
    </Canvas>
  );
}
