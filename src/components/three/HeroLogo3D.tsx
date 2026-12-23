"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";

const WORLD_SIZE = 3.35;
const MASK_SIZE = 220;

interface Logo3DAssets {
  texture: THREE.CanvasTexture;
  geometry: THREE.ExtrudeGeometry;
}

/**
 * Traces outer contours of foreground islands in a binary mask using Moore-Neighbor tracing.
 */
function extractContoursFromMask(mask: Uint8Array, size: number): THREE.Shape[] {
  const visited = new Uint8Array(size * size);
  const shapes: THREE.Shape[] = [];

  // 8-connected Moore neighborhood clockwise starting from West
  const dx = [-1, -1, 0, 1, 1, 1, 0, -1];
  const dy = [0, -1, -1, -1, 0, 1, 1, 1];

  const isForeground = (x: number, y: number) =>
    x >= 0 && x < size && y >= 0 && y < size && mask[y * size + x] === 1;

  for (let y = 1; y < size - 1; y++) {
    for (let x = 1; x < size - 1; x++) {
      const idx = y * size + x;
      if (mask[idx] === 1 && visited[idx] === 0 && mask[idx - 1] === 0) {
        // Trace outer boundary of this component
        const contour: Array<[number, number]> = [];
        let cx = x;
        let cy = y;
        let backDir = 0; // came from West (empty)
        let steps = 0;
        const maxSteps = size * size;

        do {
          contour.push([cx, cy]);
          let found = false;
          for (let i = 0; i < 8; i++) {
            const dir = (backDir + 1 + i) % 8;
            const nx = cx + dx[dir];
            const ny = cy + dy[dir];
            if (isForeground(nx, ny)) {
              backDir = (dir + 4) % 8;
              cx = nx;
              cy = ny;
              found = true;
              break;
            }
          }
          if (!found) break;
          steps++;
        } while ((cx !== x || cy !== y) && steps < maxSteps);

        // Flood-fill component so we don't re-enter it
        const queue: number[] = [idx];
        visited[idx] = 1;
        let area = 0;
        while (queue.length > 0) {
          const curr = queue.pop()!;
          area++;
          const qx = curr % size;
          const qy = Math.floor(curr / size);
          const neighbors = [
            [qx - 1, qy],
            [qx + 1, qy],
            [qx, qy - 1],
            [qx, qy + 1],
          ];
          for (const [nx, ny] of neighbors) {
            if (nx >= 0 && nx < size && ny >= 0 && ny < size) {
              const nIdx = ny * size + nx;
              if (mask[nIdx] === 1 && visited[nIdx] === 0) {
                visited[nIdx] = 1;
                queue.push(nIdx);
              }
            }
          }
        }

        // Ignore tiny speckle artifacts
        if (area < 36 || contour.length < 12) continue;

        // Subsample & smooth contour for clean beveled edges
        const sampled: Array<[number, number]> = [];
        const step = contour.length > 80 ? 3 : 2;
        for (let i = 0; i < contour.length; i += step) {
          sampled.push(contour[i]);
        }

        if (sampled.length < 6) continue;

        // Chaikin smoothing pass
        const smoothed: Array<[number, number]> = [];
        for (let i = 0; i < sampled.length; i++) {
          const p0 = sampled[i];
          const p1 = sampled[(i + 1) % sampled.length];
          smoothed.push([0.75 * p0[0] + 0.25 * p1[0], 0.75 * p0[1] + 0.25 * p1[1]]);
          smoothed.push([0.25 * p0[0] + 0.75 * p1[0], 0.25 * p0[1] + 0.75 * p1[1]]);
        }

        const shape = new THREE.Shape();
        smoothed.forEach(([px, py], idxPoint) => {
          const wx = (px / size - 0.5) * WORLD_SIZE;
          const wy = -(py / size - 0.5) * WORLD_SIZE;
          if (idxPoint === 0) shape.moveTo(wx, wy);
          else shape.lineTo(wx, wy);
        });
        shape.closePath();
        shapes.push(shape);
      }
    }
  }

  return shapes;
}

/**
 * Loads /images/logo.png, keys out the uniform cream background,
 * builds a beveled ExtrudeGeometry matching the exact mascot + coin + text silhouette,
 * and maps crisp planar UVs onto both front and back faces.
 */
function useLogo3DAssets(src: string): Logo3DAssets | null {
  const [assets, setAssets] = useState<Logo3DAssets | null>(null);

  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = src;

    img.onload = () => {
      if (cancelled) return;

      // 1. High-res keyed texture
      const texSize = 1024;
      const texCanvas = document.createElement("canvas");
      texCanvas.width = texSize;
      texCanvas.height = texSize;
      const texCtx = texCanvas.getContext("2d", { willReadFrequently: true });
      if (!texCtx) return;

      texCtx.drawImage(img, 0, 0, texSize, texSize);
      const texData = texCtx.getImageData(0, 0, texSize, texSize);
      const pixels = texData.data;

      const bgR = pixels[0];
      const bgG = pixels[1];
      const bgB = pixels[2];
      const innerTol = 26;
      const outerTol = 42;

      for (let i = 0; i < pixels.length; i += 4) {
        const dist = Math.hypot(
          pixels[i] - bgR,
          pixels[i + 1] - bgG,
          pixels[i + 2] - bgB
        );
        if (dist <= innerTol) {
          pixels[i + 3] = 0;
        } else if (dist < outerTol) {
          const factor = (dist - innerTol) / (outerTol - innerTol);
          pixels[i + 3] = Math.round(pixels[i + 3] * factor);
        }
      }
      texCtx.putImageData(texData, 0, 0);

      const texture = new THREE.CanvasTexture(texCanvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      texture.needsUpdate = true;

      // 2. Downsampled mask for fast, clean contour extraction
      const maskCanvas = document.createElement("canvas");
      maskCanvas.width = MASK_SIZE;
      maskCanvas.height = MASK_SIZE;
      const maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });
      if (!maskCtx) return;

      maskCtx.drawImage(texCanvas, 0, 0, MASK_SIZE, MASK_SIZE);
      const maskImg = maskCtx.getImageData(0, 0, MASK_SIZE, MASK_SIZE).data;
      const rawMask = new Uint8Array(MASK_SIZE * MASK_SIZE);

      for (let i = 0; i < MASK_SIZE * MASK_SIZE; i++) {
        rawMask[i] = maskImg[i * 4 + 3] > 90 ? 1 : 0;
      }

      // 1-pixel dilation so thin outlines stay solid and watertight
      const dilatedMask = new Uint8Array(MASK_SIZE * MASK_SIZE);
      for (let y = 1; y < MASK_SIZE - 1; y++) {
        for (let x = 1; x < MASK_SIZE - 1; x++) {
          const idx = y * MASK_SIZE + x;
          if (
            rawMask[idx] ||
            rawMask[idx - 1] ||
            rawMask[idx + 1] ||
            rawMask[idx - MASK_SIZE] ||
            rawMask[idx + MASK_SIZE]
          ) {
            dilatedMask[idx] = 1;
          }
        }
      }

      const shapes = extractContoursFromMask(dilatedMask, MASK_SIZE);

      const extrudeDepth = 0.2;
      const geometry = new THREE.ExtrudeGeometry(shapes, {
        depth: extrudeDepth,
        bevelEnabled: true,
        bevelThickness: 0.028,
        bevelSize: 0.02,
        bevelSegments: 3,
        curveSegments: 6,
      });

      geometry.translate(0, 0, -extrudeDepth / 2);

      // Normalize cap UVs to align pixel-for-pixel with /images/logo.png
      const posAttr = geometry.attributes.position;
      const uvAttr = geometry.attributes.uv;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vy = posAttr.getY(i);
        uvAttr.setXY(i, vx / WORLD_SIZE + 0.5, vy / WORLD_SIZE + 0.5);
      }
      uvAttr.needsUpdate = true;
      geometry.computeVertexNormals();

      setAssets({ texture, geometry });
    };

    return () => {
      cancelled = true;
    };
  }, [src]);

  useEffect(() => {
    return () => {
      assets?.texture.dispose();
      assets?.geometry.dispose();
    };
  }, [assets]);

  return assets;
}

function SilhouetteLogoMesh({ isInteracting }: { isInteracting: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const assets = useLogo3DAssets("/images/logo.png");

  const materials = useMemo(() => {
    if (!assets) return null;

    const capMaterial = new THREE.MeshStandardMaterial({
      map: assets.texture,
      transparent: true,
      alphaTest: 0.2,
      roughness: 0.34,
      metalness: 0.06,
    });

    const sideMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0B2845"),
      roughness: 0.26,
      metalness: 0.58,
      clearcoat: 0.65,
      clearcoatRoughness: 0.2,
    });

    return [capMaterial, sideMaterial];
  }, [assets]);

  useEffect(() => {
    return () => {
      materials?.forEach((mat) => mat.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    if (!isInteracting) {
      // Gentle automatic rotation + subtle pointer parallax
      meshRef.current.rotation.y += delta * 0.28;
      const targetX = -state.pointer.y * 0.14;
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetX,
        delta * 2.5
      );
    }
  });

  if (!assets || !materials) return null;

  return (
    <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.25}>
      <mesh
        ref={meshRef}
        geometry={assets.geometry}
        material={materials}
        castShadow
        receiveShadow
      />
    </Float>
  );
}

export default function HeroLogo3D() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [isInteracting, setIsInteracting] = useState(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleInteractionStart = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    setIsInteracting(true);
  };

  const handleInteractionEnd = () => {
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 1500);
  };

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  return (
    <div
      className="relative h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D Profit Panthers Logo"
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.2], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.35} color="#FFFFFF" />
        <directionalLight position={[4, 6, 5]} intensity={1.7} color="#FFFFFF" />
        <directionalLight position={[-5, -2, 4]} intensity={0.75} color="#FFC20E" />
        <directionalLight position={[0, 3, -5]} intensity={0.9} color="#FFFFFF" />

        <Suspense fallback={null}>
          <SilhouetteLogoMesh isInteracting={isInteracting} />
          <ContactShadows
            position={[0, -1.95, 0]}
            opacity={0.22}
            scale={6.5}
            blur={2.4}
            far={3.5}
            color="#0B2845"
          />
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.055}
          rotateSpeed={0.75}
          onStart={handleInteractionStart}
          onEnd={handleInteractionEnd}
        />
      </Canvas>
    </div>
  );
}
