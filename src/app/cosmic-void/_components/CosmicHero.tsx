"use client";

export function CosmicHero() {
  return (
    <>
      <section className="cosmic-hero">
        <p className="cosmic-eyebrow">Beyond the Observable</p>
        <h1 className="cosmic-title">
          <span>Drift Through</span>
          <span>Infinite Depth</span>
        </h1>
        <p className="cosmic-subtitle">
          A cinematic deep-space experience built with real-time WebGL. Watch
          nebula cores pulse, asteroids orbit, and starfields stretch into the
          void.
        </p>
        <div className="cosmic-cta-row">
          <button type="button" className="cosmic-btn-primary">
            Launch Explorer
          </button>
          <button type="button" className="cosmic-btn-ghost">
            View Missions
          </button>
        </div>
      </section>

      <section className="cosmic-stats" id="missions">
        <div>
          <div className="cosmic-stat-value">6K+</div>
          <div className="cosmic-stat-label">Star Particles</div>
        </div>
        <div>
          <div className="cosmic-stat-value">∞</div>
          <div className="cosmic-stat-label">Light Years</div>
        </div>
        <div>
          <div className="cosmic-stat-value">60fps</div>
          <div className="cosmic-stat-label">Real-time Render</div>
        </div>
      </section>

      <div className="cosmic-scroll-hint">
        <span>Scroll</span>
        <div className="cosmic-scroll-line" />
      </div>
    </>
  );
}
