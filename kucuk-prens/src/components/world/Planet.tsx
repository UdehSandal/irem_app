/* Küçük Prens esintili küçük gezegen — love_planet.png + landing_portal.png */
export default function Planet() {
  return (
    <div className="planet-wrapper" aria-label="Seni çok seviyorum yazan gezegen">
      {/* Dış yumuşak hale */}
      <div className="planet-halo" />

      {/* Gezegen görseli — "Seni çok seviyorum" yazısı görselin içinde */}
      <img
        src="/assets/landing/love_planet.png"
        alt="Seni çok seviyorum"
        className="planet-svg"
        style={{ imageRendering: 'auto' }}
      />

      {/* Portal — sol alt */}
      <div className="portal-anchor">
        <Portal />
      </div>
    </div>
  );
}

function Portal() {
  return (
    <div className="portal-wrap">
      <div className="portal-glow" />
      <img
        src="/assets/effects/landing_portal.png"
        alt="Portal"
        className="portal-img"
      />
      <span className="portal-label">Portal</span>
    </div>
  );
}
