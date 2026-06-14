"use client";

import { PrismScene } from "./PrismScene";
import { PrismNav } from "./PrismNav";
import { PrismHero } from "./PrismHero";

export function CrystalPrismLanding() {
  return (
    <>
      <PrismScene />
      <div className="prism-overlay">
        <PrismNav />
        <PrismHero />
      </div>
    </>
  );
}
