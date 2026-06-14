"use client";

import { CosmicScene } from "./CosmicScene";
import { CosmicNav } from "./CosmicNav";
import { CosmicHero } from "./CosmicHero";

export function CosmicVoidLanding() {
  return (
    <>
      <CosmicScene />
      <div className="cosmic-overlay">
        <CosmicNav />
        <CosmicHero />
      </div>
    </>
  );
}
