"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

/**
 * Sculpted 3D Sovereign Coin & Ascending Orbital Rings
 * Directly inspired by the overflowing gold coins in the Profit Panthers emblem.
 */
function CoinCluster() {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Subtle mouse-driven parallax + steady luxury rotation
      const targetX = state.pointer.y * 0.22;
      const targetY = state.pointer.x * 0.35 + t * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        delta * 3
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        delta * 3
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.14;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Primary Sovereign Coin */}
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.45}>
        <group rotation={[Math.PI / 2.2, 0.25, 0]}>
          {/* Main gold disc */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[1.45, 1.45, 0.22, 64]} />
            <meshStandardMaterial
              color="#FFC20E"
              metalness={0.82}
              roughness={0.22}
            />
          </mesh>

          {/* Recessed Midnight Navy inner face */}
          <mesh position={[0, 0.115, 0]}>
            <cylinderGeometry args={[1.15, 1.15, 0.02, 64]} />
            <meshStandardMaterial
              color="#071A2E"
              metalness={0.55}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, -0.115, 0]}>
            <cylinderGeometry args={[1.15, 1.15, 0.02, 64]} />
            <meshStandardMaterial
              color="#071A2E"
              metalness={0.55}
              roughness={0.35}
            />
          </mesh>

          {/* Ascending growth bars inside the coin face */}
          <group position={[0, 0.135, 0]}>
            <mesh position={[-0.36, 0, 0.12]}>
              <boxGeometry args={[0.18, 0.04, 0.36]} />
              <meshStandardMaterial color="#FFC20E" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[0.18, 0.04, 0.62]} />
              <meshStandardMaterial color="#FFC20E" metalness={0.85} roughness={0.2} />
            </mesh>
            <mesh position={[0.36, 0, -0.14]}>
              <boxGeometry args={[0.18, 0.04, 0.92]} />
              <meshStandardMaterial color="#F2D6AA" metalness={0.8} roughness={0.22} />
            </mesh>
          </group>

          {/* Outer milled rim */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.44, 0.045, 16, 64]} />
            <meshStandardMaterial
              color="#F2D6AA"
              metalness={0.88}
              roughness={0.18}
            />
          </mesh>
        </group>
      </Float>

      {/* Secondary Ascending Coins (echoing the overflowing coins in the logo) */}
      <Float speed={2.1} rotationIntensity={0.4} floatIntensity={0.65}>
        <mesh position={[1.55, 1.15, -0.4]} rotation={[1.1, 0.4, 0.6]}>
          <cylinderGeometry args={[0.46, 0.46, 0.09, 40]} />
          <meshStandardMaterial color="#FFC20E" metalness={0.85} roughness={0.2} />
        </mesh>
      </Float>

      <Float speed={1.9} rotationIntensity={0.35} floatIntensity={0.55}>
        <mesh position={[-1.45, -1.05, 0.35]} rotation={[0.9, -0.5, 0.4]}>
          <cylinderGeometry args={[0.36, 0.36, 0.08, 40]} />
          <meshStandardMaterial color="#F2D6AA" metalness={0.8} roughness={0.24} />
        </mesh>
      </Float>

      {/* Precision Orbital Growth Rings */}
      <mesh ref={outerRingRef} rotation={[0.45, 0.35, 0]}>
        <torusGeometry args={[2.25, 0.012, 12, 96]} />
        <meshStandardMaterial color="#F2D6AA" metalness={0.7} roughness={0.3} />
      </mesh>

      <mesh ref={innerRingRef} rotation={[-0.55, 0.25, 0.4]}>
        <torusGeometry args={[1.88, 0.01, 12, 96]} />
        <meshStandardMaterial color="#FFC20E" metalness={0.75} roughness={0.25} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.9} color="#F2D6AA" />
        <directionalLight position={[5, 6, 5]} intensity={2.4} color="#FFF4D6" />
        <directionalLight position={[-5, -4, 3]} intensity={1.1} color="#FFC20E" />
        <pointLight position={[0, 3, 4]} intensity={1.4} color="#FFFFFF" />
        <CoinCluster />
      </Canvas>
    </div>
  );
}
