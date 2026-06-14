import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "3D Landing Page Demos",
  description:
    "A collection of independent 3D animation landing pages built with Next.js and React Three Fiber.",
};

const demos = [
  {
    href: "/cosmic-void",
    title: "Cosmic Void",
    theme: "Deep Space",
    description:
      "Nebula cores, starfields, and orbiting asteroids in a cinematic dark-space theme.",
    gradient: "from-violet-600 via-cyan-500 to-pink-500",
    accent: "text-cyan-400",
  },
  {
    href: "/crystal-prism",
    title: "Crystal Prism",
    theme: "Glass & Light",
    description:
      "Refractive crystal shards and iridescent geometry in a minimal luxury theme.",
    gradient: "from-indigo-500 via-rose-400 to-amber-300",
    accent: "text-indigo-400",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-950 px-6 py-20 text-zinc-100">
      <main className="w-full max-w-4xl">
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.35em] text-zinc-500">
          3D Web Demos
        </p>
        <h1 className="mb-4 text-center text-4xl font-semibold tracking-tight sm:text-5xl">
          Landing Page Gallery
        </h1>
        <p className="mx-auto mb-16 max-w-xl text-center text-lg text-zinc-400">
          Each page is fully independent — its own theme, components, styles,
          and 3D scene. Pick a demo to explore.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {demos.map((demo) => (
            <Link
              key={demo.href}
              href={demo.href}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 p-8 transition-all hover:border-zinc-600 hover:bg-zinc-900/80"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br opacity-10 transition-opacity group-hover:opacity-20 ${demo.gradient}`}
              />
              <div className="relative">
                <p
                  className={`mb-2 text-xs font-medium uppercase tracking-[0.2em] ${demo.accent}`}
                >
                  {demo.theme}
                </p>
                <h2 className="mb-3 text-2xl font-semibold">{demo.title}</h2>
                <p className="mb-6 text-sm leading-relaxed text-zinc-400">
                  {demo.description}
                </p>
                <span className="text-sm font-medium text-zinc-200 transition-colors group-hover:text-white">
                  View demo →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
