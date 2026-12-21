/**
 * Balanced dark-theme studio lighting for the hero 3D workstation.
 * Uses cool blue/cyan accents matching the portfolio palette.
 */
function Lighting() {
  return (
    <>
      {/* Soft base fill so shadows stay readable against the dark background */}
      <ambientLight intensity={0.65} color="#cbd5e1" />

      {/* Main key light from upper-right */}
      <directionalLight
        position={[4, 6, 4]}
        intensity={1.6}
        color="#f8fafc"
        castShadow={false}
      />

      {/* Cool electric-blue rim light */}
      <directionalLight
        position={[-4, 3, -3]}
        intensity={0.9}
        color="#3b82f6"
      />

      {/* Subtle cyan screen-glow accent from front-left */}
      <pointLight position={[-1.5, 1.5, 2.5]} intensity={1.2} color="#22d3ee" />
    </>
  );
}

export default Lighting;
