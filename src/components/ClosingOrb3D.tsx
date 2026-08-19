"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Lightformer, Environment } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import type { Group } from "three";

function OrbitalSystem({ animate }: { animate: boolean }) {
  const system = useRef<Group>(null);

  useFrame(({ clock }, delta) => {
    if (!animate) return;

    const elapsed = clock.getElapsedTime();
    if (system.current) {
      // The reference reads as one interlocked object. Keep every orbit locked
      // together so the silhouette does not collapse while it turns.
      system.current.rotation.y += delta * 0.18;
      system.current.rotation.x = 0.44 + Math.sin(elapsed * 0.36) * 0.025;
      system.current.position.y = Math.sin(elapsed * 0.5) * 0.025;
    }
  });

  return (
    <group ref={system} rotation={[0.44, -0.34, -0.12]}>
      {/* Three mutually perpendicular circles keep a balanced star silhouette
          through the full turn. None of the rings is stretched. */}
      <group>
        <mesh castShadow>
          <torusGeometry args={[1.12, 0.105, 32, 160]} />
          <meshPhysicalMaterial
            color="#050508"
            metalness={0.82}
            roughness={0.2}
            clearcoat={0.8}
            clearcoatRoughness={0.12}
          />
        </mesh>
      </group>

      <group rotation={[Math.PI / 2, 0, 0]}>
        <mesh castShadow>
          <torusGeometry args={[1.1, 0.1, 32, 160]} />
          <meshPhysicalMaterial
            color="#09090d"
            metalness={0.88}
            roughness={0.24}
            clearcoat={0.72}
            clearcoatRoughness={0.14}
          />
        </mesh>
      </group>

      <group rotation={[0, Math.PI / 2, 0]}>
        <mesh castShadow>
          <torusGeometry args={[1.08, 0.098, 32, 160]} />
          <meshPhysicalMaterial
            color="#030306"
            metalness={0.86}
            roughness={0.18}
            clearcoat={0.9}
            clearcoatRoughness={0.1}
          />
        </mesh>
      </group>

      {/* A true sphere; only its seam is tilted backward to match the render. */}
      <group rotation={[-0.58, 0.08, -0.12]} position={[0, -0.03, 0.03]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.7, 72, 72]} />
          <meshPhysicalMaterial
            color="#f4f4f2"
            roughness={0.22}
            metalness={0.03}
            clearcoat={0.72}
            clearcoatRoughness={0.14}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.7, 0.017, 20, 160]} />
          <meshStandardMaterial
            color="#245cff"
            emissive="#003bd1"
            emissiveIntensity={1.15}
            roughness={0.2}
            metalness={0.48}
          />
        </mesh>
      </group>

      <group position={[0.91, 0, 0.62]}>
        <pointLight color="#245cff" intensity={2.8} distance={1.4} />
        <mesh>
          <sphereGeometry args={[0.11, 32, 32]} />
          <meshPhysicalMaterial
            color="#3d67ff"
            emissive="#123cff"
            emissiveIntensity={1.6}
            metalness={0.35}
            roughness={0.16}
            clearcoat={1}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function ClosingOrb3D() {
  const container = useRef<HTMLDivElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = container.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const animate = motionAllowed && inView;

  return (
    <div ref={container} style={{ width: "100%", height: "100%" }}>
      <Canvas
        dpr={[1, 2]}
        frameloop={animate ? "always" : "demand"}
        camera={{ position: [0, 0, 4.6], fov: 36 }}
        gl={{ antialias: true, alpha: true, premultipliedAlpha: false }}
        onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[3.2, 4.2, 4]} intensity={3.2} color="#ffffff" />
        <directionalLight position={[-3.5, 1.4, 2]} intensity={1.4} color="#8aa8ff" />
        <pointLight position={[0, -2.5, 2.5]} intensity={1.2} color="#ffb9a2" />

        <Environment background={false} resolution={128}>
          <Lightformer
            intensity={3.5}
            position={[0, 4, -3]}
            scale={[7, 5, 1]}
            color="#ffffff"
          />
          <Lightformer
            intensity={2.2}
            position={[-4, 1, 2]}
            rotation-y={Math.PI / 2}
            scale={[6, 4, 1]}
            color="#7695ff"
          />
        </Environment>

        <OrbitalSystem animate={animate} />
      </Canvas>
    </div>
  );
}
