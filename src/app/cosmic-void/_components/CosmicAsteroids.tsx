"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type AsteroidData = {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  speed: number;
  orbitRadius: number;
  orbitOffset: number;
};

function createAsteroidField(): AsteroidData[] {
  return Array.from({ length: 12 }, (_, i) => ({
    position: [0, 0, 0] as [number, number, number],
    rotation: [
      Math.random() * Math.PI,
      Math.random() * Math.PI,
      Math.random() * Math.PI,
    ] as [number, number, number],
    scale: 0.08 + Math.random() * 0.15,
    speed: 0.15 + Math.random() * 0.25,
    orbitRadius: 3.5 + Math.random() * 2.5,
    orbitOffset: (i / 12) * Math.PI * 2,
  }));
}

const asteroidField = createAsteroidField();

export function CosmicAsteroids() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!groupRef.current) return;

    groupRef.current.children.forEach((child, i) => {
      const data = asteroidField[i];
      const angle = t * data.speed + data.orbitOffset;
      child.position.x = Math.cos(angle) * data.orbitRadius;
      child.position.z = Math.sin(angle) * data.orbitRadius;
      child.position.y = Math.sin(angle * 2 + data.orbitOffset) * 0.5;
      child.rotation.x += 0.01;
      child.rotation.y += 0.015;
    });
  });

  return (
    <group ref={groupRef}>
      {asteroidField.map((asteroid, i) => (
        <mesh
          key={i}
          position={asteroid.position}
          rotation={asteroid.rotation}
          scale={asteroid.scale}
        >
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#64748b"
            roughness={0.9}
            metalness={0.3}
            emissive="#1e1b4b"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}
