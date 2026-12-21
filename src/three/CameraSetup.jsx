import { useEffect } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useThree } from '@react-three/fiber';

/**
 * Adjusts camera distance responsively based on the canvas width so the 3D desk
 * stays framed on mobile, tablet, and desktop without clipping, and configures
 * OrbitControls with zoom/pan disabled so page scrolling is never hijacked.
 */
function CameraSetup({ allowInteraction = true }) {
  const { camera, size } = useThree();

  useEffect(() => {
    // Pull camera back slightly on narrow viewports so the full desk fits cleanly
    if (size.width < 380) {
      camera.position.set(0.25, 1.3, 4.9);
    } else if (size.width < 520) {
      camera.position.set(0.28, 1.22, 4.35);
    } else {
      camera.position.set(0.3, 1.15, 3.85);
    }
    camera.lookAt(0, 0, 0);
  }, [camera, size.width]);

  if (!allowInteraction) return null;

  return (
    <OrbitControls
      enableZoom={false}
      enablePan={false}
      enableDamping
      dampingFactor={0.05}
      rotateSpeed={0.65}
      minPolarAngle={Math.PI / 3.2}
      maxPolarAngle={Math.PI / 2.05}
      minAzimuthAngle={-Math.PI / 4}
      maxAzimuthAngle={Math.PI / 4}
    />
  );
}

export default CameraSetup;
