"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Grid } from "@react-three/drei";
import * as THREE from "three";

export function PrismFloor() {
  const gridRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (gridRef.current) {
      gridRef.current.position.y =
        -2 + Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  return (
    <group ref={gridRef} position={[0, -2, 0]} rotation={[0, 0, 0]}>
      <Grid
        args={[20, 20]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#c4b5fd"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#a5b4fc"
        fadeDistance={18}
        fadeStrength={1.5}
        followCamera={false}
        infiniteGrid
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial
          color="#f8f6f2"
          roughness={0.8}
          metalness={0.1}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}
