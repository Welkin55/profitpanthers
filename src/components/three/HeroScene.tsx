"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const EXTRUSION_LAYERS = 16;
const EXTRUSION_DEPTH = 0.18;

/**
 * Generates a cut-to-cut transparent CanvasTexture from /images/logo.png
 * by keying out the uniform cream background while preserving white gloves,
 * gold coins, navy shading, and dark outlines.
 */
function useCutoutLogoTexture(src: string): THREE.CanvasTexture | null {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      if (cancelled) return;

      const size = 1024;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, size, size);
      const imageData = ctx.getImageData(0, 0, size, size);
      const data = imageData.data;

      // Sample top-left corner background color
      const bgR = data[0];
      const bgG = data[1];
      const bgB = data[2];

      const innerThreshold = 26;
      const outerThreshold = 42;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const dist = Math.hypot(r - bgR, g - bgG, b - bgB);

        if (dist <= innerThreshold) {
          data[i + 3] = 0;
        } else if (dist < outerThreshold) {
          const factor = (dist - innerThreshold) / (outerThreshold - innerThreshold);
          data[i + 3] = Math.round(data[i + 3] * factor);
        }
      }

      ctx.putImageData(imageData, 0, 0);

      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
      setTexture(tex);
    };

    return () => {
      cancelled = true;
    };
  }, [src]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  return texture;
}

/**
 * Pure cut-to-cut 3D Profit Panthers logo with stacked silhouette extrusion.
 * No square box, no circle, no external ring.
 */
function CutoutLogo3D() {
  const groupRef = useRef<THREE.Group>(null);
  const texture = useCutoutLogoTexture("/images/logo.png");

  const layerOffsets = useMemo(() => {
    const offsets: number[] = [];
    for (let i = 0; i < EXTRUSION_LAYERS; i++) {
      const t = i / (EXTRUSION_LAYERS - 1);
      offsets.push((t - 0.5) * EXTRUSION_DEPTH);
    }
    return offsets;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    const targetX = -state.pointer.y * 0.22 + Math.sin(t * 0.55) * 0.05;
    const targetY = state.pointer.x * 0.36 + Math.sin(t * 0.7) * 0.22;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      delta * 4
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      delta * 4
    );
  });

  if (!texture) return null;

  return (
    <group ref={groupRef}>
      <Float speed={1.8} rotationIntensity={0.12} floatIntensity={0.32}>
        {layerOffsets.map((zOffset, index) => {
          const isCap = index === 0 || index === EXTRUSION_LAYERS - 1;
          return (
            <mesh
              key={index}
              position={[0, 0, zOffset]}
              rotation={index === 0 ? [0, Math.PI, 0] : [0, 0, 0]}
            >
              <planeGeometry args={[3.45, 3.45]} />
              {isCap ? (
                <meshStandardMaterial
                  map={texture}
                  transparent
                  alphaTest={0.35}
                  roughness={0.32}
                  metalness={0.08}
                  side={THREE.FrontSide}
                />
              ) : (
                <meshStandardMaterial
                  map={texture}
                  color="#071A2E"
                  transparent
                  alphaTest={0.4}
                  roughness={0.45}
                  metalness={0.35}
                  side={THREE.DoubleSide}
                />
              )}
            </mesh>
          );
        })}
      </Float>
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.4], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.35} color="#FFFFFF" />
        <directionalLight position={[4, 5, 6]} intensity={1.6} color="#FFFFFF" />
        <directionalLight position={[-4, -3, 4]} intensity={0.7} color="#FFC20E" />
        <CutoutLogo3D />
      </Canvas>
    </div>
  );
}
