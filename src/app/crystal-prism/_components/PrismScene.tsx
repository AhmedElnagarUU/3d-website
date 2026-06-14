"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { PrismCrystals } from "./PrismCrystals";
import { PrismFloor } from "./PrismFloor";
import { PrismLightOrbs } from "./PrismLightOrbs";

function PrismSceneContent() {
  return (
    <>
      <color attach="background" args={["#f8f6f2"]} />
      <fog attach="fog" args={["#f8f6f2", 8, 25]} />

      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1} color="#ffffff" />
      <directionalLight position={[-3, 4, -2]} intensity={0.4} color="#c4b5fd" />

      <Environment preset="apartment" />
      <PrismCrystals />
      <PrismFloor />
      <PrismLightOrbs />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.25}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 4}
      />
    </>
  );
}

export function PrismScene() {
  return (
    <div className="prism-canvas-wrap">
      <Canvas
        camera={{ position: [4, 2, 6], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={null}>
          <PrismSceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
