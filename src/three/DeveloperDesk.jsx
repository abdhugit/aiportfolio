import { useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const MODEL_PATH = '/models/developer-desk.glb';

// Used only when /models/developer-desk.glb is present in public/models/
function CustomGLBDesk() {
  const { scene } = useGLTF(MODEL_PATH);
  return <primitive object={scene} scale={1} />;
}

// Built-in 3D developer workstation with animated screen cursor, floating tech accents,
// keyboard glow, and subtle mug steam.
function ProceduralDesk({ reducedMotion = false }) {
  const cursorRef = useRef(null);
  const codeLine1Ref = useRef(null);
  const codeLine2Ref = useRef(null);
  const keyboardGlowRef = useRef(null);
  const cubeAccentRef = useRef(null);
  const ringAccentRef = useRef(null);
  const steamRef = useRef(null);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    // Blinking / scanning terminal cursor
    if (cursorRef.current) {
      cursorRef.current.visible = Math.sin(t * 5) > -0.2;
    }

    // Gentle screen code-line pulse
    if (codeLine1Ref.current) {
      codeLine1Ref.current.emissiveIntensity = 0.9 + Math.sin(t * 2.2) * 0.35;
    }
    if (codeLine2Ref.current) {
      codeLine2Ref.current.emissiveIntensity = 0.8 + Math.cos(t * 1.8) * 0.3;
    }

    // Soft keyboard backlight breathing
    if (keyboardGlowRef.current) {
      keyboardGlowRef.current.emissiveIntensity = 0.35 + Math.sin(t * 1.6) * 0.2;
    }

    // Floating holographic accent shapes around the workstation
    if (cubeAccentRef.current) {
      cubeAccentRef.current.position.y = 0.85 + Math.sin(t * 1.5) * 0.08;
      cubeAccentRef.current.rotation.x = t * 0.5;
      cubeAccentRef.current.rotation.y = t * 0.7;
    }
    if (ringAccentRef.current) {
      ringAccentRef.current.position.y = 0.62 + Math.cos(t * 1.3) * 0.07;
      ringAccentRef.current.rotation.z = t * 0.45;
      ringAccentRef.current.rotation.x = 0.6 + Math.sin(t * 0.8) * 0.2;
    }

    // Subtle rising steam loop above the coffee mug
    if (steamRef.current) {
      const cycle = (t * 0.55) % 1;
      steamRef.current.position.y = -0.05 + cycle * 0.24;
      const scale = 0.7 + cycle * 0.6;
      steamRef.current.scale.set(scale, scale, scale);
      steamRef.current.material.opacity = (1 - cycle) * 0.45;
    }
  });

  return (
    <group rotation={[0.04, -0.32, 0]}>
      {/* Desk tabletop */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[2.8, 0.09, 1.35]} />
        <meshStandardMaterial color="#162036" roughness={0.55} metalness={0.2} />
      </mesh>

      {/* Desk legs */}
      {[
        [-1.25, -0.82, -0.55],
        [1.25, -0.82, -0.55],
        [-1.25, -0.82, 0.55],
        [1.25, -0.82, 0.55],
      ].map(([x, y, z], index) => (
        <mesh key={index} position={[x, y, z]}>
          <boxGeometry args={[0.08, 0.88, 0.08]} />
          <meshStandardMaterial color="#0b1120" roughness={0.6} metalness={0.35} />
        </mesh>
      ))}

      {/* Desk mat */}
      <mesh position={[0.05, -0.298, 0.14]}>
        <boxGeometry args={[1.55, 0.015, 0.65]} />
        <meshStandardMaterial color="#090d16" roughness={0.85} />
      </mesh>

      {/* Monitor stand base & neck */}
      <mesh position={[0.1, -0.29, -0.28]}>
        <boxGeometry args={[0.46, 0.025, 0.28]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0.1, -0.02, -0.33]}>
        <boxGeometry args={[0.08, 0.52, 0.06]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* Main widescreen monitor frame */}
      <mesh position={[0.1, 0.36, -0.28]}>
        <boxGeometry args={[1.62, 0.94, 0.06]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.4} />
      </mesh>

      {/* Monitor screen surface */}
      <mesh position={[0.1, 0.36, -0.246]}>
        <planeGeometry args={[1.5, 0.82]} />
        <meshStandardMaterial
          color="#071021"
          emissive="#0c1d3d"
          emissiveIntensity={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Stylized code editor lines on the screen */}
      <mesh position={[-0.38, 0.61, -0.242]}>
        <planeGeometry args={[0.36, 0.045]} />
        <meshStandardMaterial
          ref={codeLine1Ref}
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.1}
        />
      </mesh>
      <mesh position={[-0.24, 0.5, -0.242]}>
        <planeGeometry args={[0.64, 0.04]} />
        <meshStandardMaterial
          ref={codeLine2Ref}
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={1.0}
        />
      </mesh>
      <mesh position={[-0.3, 0.39, -0.242]}>
        <planeGeometry args={[0.52, 0.04]} />
        <meshStandardMaterial color="#64748b" emissive="#334155" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-0.2, 0.28, -0.242]}>
        <planeGeometry args={[0.72, 0.04]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[-0.34, 0.17, -0.242]}>
        <planeGeometry args={[0.44, 0.04]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.9} />
      </mesh>

      {/* Blinking editor cursor */}
      <mesh ref={cursorRef} position={[-0.08, 0.17, -0.241]}>
        <planeGeometry args={[0.025, 0.055]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.4} />
      </mesh>

      {/* Side terminal window on the monitor */}
      <mesh position={[0.54, 0.36, -0.243]}>
        <planeGeometry args={[0.46, 0.6]} />
        <meshStandardMaterial color="#0b1326" emissive="#0f2547" emissiveIntensity={0.7} />
      </mesh>
      <mesh position={[0.48, 0.52, -0.24]}>
        <planeGeometry args={[0.24, 0.035]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.1} />
      </mesh>
      <mesh position={[0.52, 0.42, -0.24]}>
        <planeGeometry args={[0.3, 0.03]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.8} />
      </mesh>

      {/* Angled laptop on the left */}
      <group position={[-0.98, -0.29, 0.08]} rotation={[0, 0.42, 0]}>
        <mesh position={[0, 0.015, 0]}>
          <boxGeometry args={[0.58, 0.025, 0.4]} />
          <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.4} />
        </mesh>
        <group position={[0, 0.2, -0.19]} rotation={[-0.22, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.58, 0.38, 0.02]} />
            <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.012]}>
            <planeGeometry args={[0.52, 0.32]} />
            <meshStandardMaterial
              color="#081326"
              emissive="#164e63"
              emissiveIntensity={0.85}
            />
          </mesh>
        </group>
      </group>

      {/* Mechanical keyboard with breathing backlight */}
      <mesh position={[-0.02, -0.275, 0.16]}>
        <boxGeometry args={[0.74, 0.03, 0.26]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[-0.02, -0.258, 0.16]}>
        <boxGeometry args={[0.68, 0.01, 0.2]} />
        <meshStandardMaterial
          ref={keyboardGlowRef}
          color="#334155"
          emissive="#2563eb"
          emissiveIntensity={0.45}
        />
      </mesh>

      {/* Mouse */}
      <mesh position={[0.56, -0.275, 0.17]}>
        <boxGeometry args={[0.13, 0.032, 0.2]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.35} />
      </mesh>

      {/* Coffee mug & rising steam ring */}
      <group position={[1.05, -0.22, 0.22]}>
        <mesh>
          <cylinderGeometry args={[0.085, 0.075, 0.18, 24]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.087, 0.087, 0.02, 24]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.6} />
        </mesh>
      </group>
      <mesh ref={steamRef} position={[1.05, -0.05, 0.22]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.025, 0.045, 20]} />
        <meshBasicMaterial color="#cbd5e1" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>

      {/* Floating holographic accent cube & ring */}
      <mesh ref={cubeAccentRef} position={[-1.08, 0.85, -0.22]}>
        <boxGeometry args={[0.16, 0.16, 0.16]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.6}
          wireframe
        />
      </mesh>
      <mesh ref={ringAccentRef} position={[1.18, 0.62, -0.35]}>
        <torusGeometry args={[0.12, 0.022, 12, 28]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#3b82f6"
          emissiveIntensity={0.7}
        />
      </mesh>
    </group>
  );
}

/**
 * Renders the custom GLB desk when `/models/developer-desk.glb` is present,
 * or the built-in 3D procedural desk otherwise, with subtle floating motion,
 * responsive scaling, and smooth pointer parallax.
 */
function DeveloperDesk({ useCustomModel = false, reducedMotion = false }) {
  const groupRef = useRef(null);
  const { size } = useThree();

  // Slightly scale down on compact mobile canvases so margins stay balanced
  const responsiveScale = size.width < 380 ? 0.88 : size.width < 520 ? 0.94 : 1;

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;

    const elapsed = state.clock.getElapsedTime();
    const targetRotY = Math.sin(elapsed * 0.45) * 0.08 + state.pointer.x * 0.16;
    const targetRotX = -state.pointer.y * 0.08;

    groupRef.current.position.y = Math.sin(elapsed * 0.9) * 0.055;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.06
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      0.06
    );
  });

  return (
    <group ref={groupRef} scale={responsiveScale}>
      {useCustomModel ? (
        <CustomGLBDesk />
      ) : (
        <ProceduralDesk reducedMotion={reducedMotion} />
      )}
    </group>
  );
}

export default DeveloperDesk;
