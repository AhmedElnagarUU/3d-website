"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { CosmicStarField } from "./CosmicStarField";
import { CosmicNebulaCore } from "./CosmicNebulaCore";
import { CosmicAsteroids } from "./CosmicAsteroids";

function CosmicSceneContent() {
  return (
    <>
      <color attach="background" args={["#030014"]} />
      <fog attach="fog" args={["#030014", 15, 60]} />

      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#22d3ee" />
      <pointLight position={[-5, -3, -5]} intensity={0.8} color="#7c3aed" />
      <spotLight
        position={[0, 8, 0]}
        angle={0.4}
        penumbra={1}
        intensity={0.6}
        color="#f472b6"
      />

      <CosmicStarField />
      <Stars radius={100} depth={50} count={3000} factor={3} fade speed={0.5} />
      <CosmicNebulaCore />
      <CosmicAsteroids />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.4}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
}

export function CosmicScene() {
  return (
    <div className="cosmic-canvas-wrap">
      <Canvas
        camera={{ position: [0, 1.5, 7], fov: 55 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={null}>
          <CosmicSceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
