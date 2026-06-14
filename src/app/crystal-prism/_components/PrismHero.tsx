"use client";

export function PrismHero() {
  return (
    <>
      <section className="prism-hero">
        <p className="prism-eyebrow">Light &amp; Geometry</p>
        <h1 className="prism-title">
          Refracted
          <br />
          <em>Elegance</em>
        </h1>
        <p className="prism-subtitle">
          Floating crystal shards catch and bend light in real time. A minimal
          luxury experience where glass geometry meets chromatic dispersion.
        </p>
        <div className="prism-cta-row">
          <button type="button" className="prism-btn-primary">
            Enter Gallery
          </button>
          <button type="button" className="prism-btn-outline">
            Our Craft
          </button>
        </div>
      </section>

      <section className="prism-features" id="collection">
        <div className="prism-feature">
          <div className="prism-feature-icon">I</div>
          <div className="prism-feature-title">Transmission</div>
          <p className="prism-feature-desc">
            Physically-based glass materials with chromatic aberration and
            real-time refraction.
          </p>
        </div>
        <div className="prism-feature">
          <div className="prism-feature-icon">II</div>
          <div className="prism-feature-title">Dispersion</div>
          <p className="prism-feature-desc">
            Light splits through faceted geometry, painting the scene with
            iridescent hues.
          </p>
        </div>
        <div className="prism-feature">
          <div className="prism-feature-icon">III</div>
          <div className="prism-feature-title">Motion</div>
          <p className="prism-feature-desc">
            Gentle orbital drift and floating animation create a living,
            breathing composition.
          </p>
        </div>
      </section>

      <div className="prism-badge">WebGL Demo</div>
    </>
  );
}
