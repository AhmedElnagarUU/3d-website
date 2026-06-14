import type { Metadata } from "next";
import "./cosmic-void.css";

export const metadata: Metadata = {
  title: "Cosmic Void — Deep Space 3D Experience",
  description:
    "An immersive deep-space 3D landing page with nebula particles and orbital animations.",
};

export default function CosmicVoidLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="cosmic-root">{children}</div>;
}
