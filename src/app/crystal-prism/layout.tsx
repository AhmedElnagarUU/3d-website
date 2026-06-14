import type { Metadata } from "next";
import "./crystal-prism.css";

export const metadata: Metadata = {
  title: "Crystal Prism — Refractive 3D Experience",
  description:
    "An elegant crystal-themed 3D landing page with glass refraction and floating geometric forms.",
};

export default function CrystalPrismLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="prism-root">{children}</div>;
}
