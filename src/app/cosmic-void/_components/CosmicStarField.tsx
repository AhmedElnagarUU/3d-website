"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const STAR_COUNT = 6000;

function createStarFieldBuffers() {
  const positions = new Float32Array(STAR_COUNT * 3);
  const colors = new Float32Array(STAR_COUNT * 3);

  for (let i = 0; i < STAR_COUNT; i++) {
    const radius = 40 + Math.random() * 80;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);

    const tint = Math.random();
    if (tint > 0.85) {
      colors[i * 3] = 0.4;
      colors[i * 3 + 1] = 0.9;
      colors[i * 3 + 2] = 1;
    } else if (tint > 0.7) {
      colors[i * 3] = 0.7;
      colors[i * 3 + 1] = 0.4;
      colors[i * 3 + 2] = 1;
    } else {
      colors[i * 3] = 0.9;
      colors[i * 3 + 1] = 0.9;
      colors[i * 3 + 2] = 1;
    }
  }

  return { positions, colors };
}

const starFieldBuffers = createStarFieldBuffers();

export function CosmicStarField() {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.015;
      pointsRef.current.rotation.x += delta * 0.005;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[starFieldBuffers.positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[starFieldBuffers.colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
