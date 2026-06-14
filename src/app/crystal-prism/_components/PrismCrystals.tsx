"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

type CrystalConfig = {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  geometry: "octahedron" | "icosahedron" | "tetrahedron";
  color: string;
  speed: number;
};

export function PrismCrystals() {
  const groupRef = useRef<THREE.Group>(null);

  const crystals = useMemo<CrystalConfig[]>(
    () => [
      {
        position: [-1.5, 0.5, 0],
        rotation: [0.4, 0.2, 0],
        scale: 1.2,
        geometry: "icosahedron",
        color: "#a5b4fc",
        speed: 0.3,
      },
      {
        position: [1.8, -0.3, -0.5],
        rotation: [0.1, 0.8, 0.3],
        scale: 0.9,
        geometry: "octahedron",
        color: "#f9a8d4",
        speed: 0.45,
      },
      {
        position: [0.3, 1.2, -1],
        rotation: [0.6, 0.1, 0.5],
        scale: 0.7,
        geometry: "tetrahedron",
        color: "#5eead4",
        speed: 0.55,
      },
      {
        position: [-0.8, -1, 0.8],
        rotation: [0.2, 0.4, 0.1],
        scale: 0.55,
        geometry: "octahedron",
        color: "#fcd34d",
        speed: 0.35,
      },
      {
        position: [2.2, 0.8, 0.5],
        rotation: [0.3, 0.6, 0.2],
        scale: 0.45,
        geometry: "tetrahedron",
        color: "#c4b5fd",
        speed: 0.5,
      },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;

    groupRef.current.children.forEach((child, i) => {
      const config = crystals[i];
      child.rotation.x = config.rotation[0] + t * config.speed * 0.3;
      child.rotation.y = config.rotation[1] + t * config.speed * 0.5;
      child.position.y =
        config.position[1] + Math.sin(t * config.speed + i) * 0.15;
    });
  });

  return (
    <group ref={groupRef}>
      {crystals.map((crystal, i) => (
        <mesh
          key={i}
          position={crystal.position}
          rotation={crystal.rotation}
          scale={crystal.scale}
        >
          {crystal.geometry === "icosahedron" && (
            <icosahedronGeometry args={[1, 0]} />
          )}
          {crystal.geometry === "octahedron" && (
            <octahedronGeometry args={[1, 0]} />
          )}
          {crystal.geometry === "tetrahedron" && (
            <tetrahedronGeometry args={[1, 0]} />
          )}
          <MeshTransmissionMaterial
            backside
            samples={4}
            resolution={256}
            transmission={0.95}
            roughness={0.05}
            thickness={0.8}
            ior={1.5}
            chromaticAberration={0.06}
            anisotropy={0.3}
            distortion={0.2}
            distortionScale={0.3}
            temporalDistortion={0.1}
            color={crystal.color}
          />
        </mesh>
      ))}
    </group>
  );
}
