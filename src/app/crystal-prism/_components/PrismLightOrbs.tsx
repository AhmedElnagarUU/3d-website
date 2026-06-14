"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function PrismLightOrbs() {
  const orb1 = useRef<THREE.Mesh>(null);
  const orb2 = useRef<THREE.Mesh>(null);
  const orb3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (orb1.current) {
      orb1.current.position.x = Math.sin(t * 0.4) * 3;
      orb1.current.position.y = 2 + Math.cos(t * 0.3) * 0.5;
    }
    if (orb2.current) {
      orb2.current.position.x = Math.cos(t * 0.35) * 2.5;
      orb2.current.position.z = Math.sin(t * 0.35) * 2;
      orb2.current.position.y = 1.5 + Math.sin(t * 0.5) * 0.3;
    }
    if (orb3.current) {
      orb3.current.position.x = -2 + Math.sin(t * 0.25) * 1.5;
      orb3.current.position.y = 0.5 + Math.cos(t * 0.45) * 0.4;
    }
  });

  return (
    <>
      <mesh ref={orb1}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color="#6366f1" />
        <pointLight color="#6366f1" intensity={2} distance={8} />
      </mesh>
      <mesh ref={orb2}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color="#ec4899" />
        <pointLight color="#ec4899" intensity={1.5} distance={6} />
      </mesh>
      <mesh ref={orb3}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshBasicMaterial color="#14b8a6" />
        <pointLight color="#14b8a6" intensity={1.2} distance={5} />
      </mesh>
    </>
  );
}
