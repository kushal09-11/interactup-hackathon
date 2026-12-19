import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

function TranslucentMicModel({ isDark }: { isDark: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const coilRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.42;
      groupRef.current.rotation.z = -0.32 + Math.sin(t * 0.9) * 0.08;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 1.1) * 0.2;
      ring1Ref.current.scale.setScalar(1 + Math.sin(t * 2.2) * 0.06);
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.65;
      ring2Ref.current.rotation.x = Math.PI / 3 + Math.cos(t * 0.8) * 0.15;
    }
    if (coilRef.current) {
      coilRef.current.rotation.y -= delta * 1.2;
    }
  });

  const accent = isDark ? '#6094FA' : '#1D4ED8';
  const glow = isDark ? '#93C5FD' : '#0F766E';
  const wireframeColor = isDark ? '#93C5FD' : '#1E293B';
  const metalBase = isDark ? '#1E293B' : '#334155';

  return (
    <group ref={groupRef} scale={0.98} position={[0, -0.02, 0]}>
      {/* Translucent frosted glass outer capsule dome */}
      <mesh position={[0, 1.02, 0]}>
        <sphereGeometry args={[0.68, 48, 48]} />
        <meshPhysicalMaterial
          color={isDark ? '#DBEAFE' : '#EFF6FF'}
          transparent
          opacity={0.54}
          roughness={0.08}
          metalness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.05}
          iridescence={1}
          iridescenceIOR={1.4}
          reflectivity={1}
        />
      </mesh>

      {/* Wireframe acoustic grille overlay */}
      <mesh position={[0, 1.02, 0]}>
        <icosahedronGeometry args={[0.7, 2]} />
        <meshStandardMaterial
          color={wireframeColor}
          wireframe
          roughness={0.2}
          metalness={0.85}
          transparent
          opacity={isDark ? 0.36 : 0.34}
        />
      </mesh>

      {/* Glowing internal acoustic coil core */}
      <mesh ref={coilRef} position={[0, 1.02, 0]}>
        <torusKnotGeometry args={[0.28, 0.075, 96, 16, 2, 3]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={1.15}
          roughness={0.18}
          metalness={0.65}
        />
      </mesh>

      {/* Chrome collar ring */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.56, 0.44, 0.24, 36]} />
        <meshStandardMaterial color="#E2E8F0" metalness={0.96} roughness={0.12} />
      </mesh>
      <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.45, 0.045, 16, 48]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.45} metalness={0.55} roughness={0.2} />
      </mesh>

      {/* Translucent frosted glass handle body */}
      <mesh position={[0, -0.52, 0]}>
        <cylinderGeometry args={[0.38, 0.24, 1.56, 36]} />
        <meshPhysicalMaterial
          color={isDark ? '#BFDBFE' : '#DBEAFE'}
          transparent
          opacity={0.62}
          roughness={0.12}
          metalness={0.15}
          clearcoat={1}
          clearcoatRoughness={0.08}
          iridescence={0.85}
        />
      </mesh>

      {/* Inner chrome core rod visible through translucent handle */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.13, 0.09, 1.38, 24]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.55}
          metalness={0.88}
          roughness={0.18}
        />
      </mesh>

      {/* Power button accent */}
      <mesh position={[0, -0.22, 0.36]}>
        <boxGeometry args={[0.14, 0.26, 0.09]} />
        <meshStandardMaterial color={metalBase} metalness={0.75} roughness={0.2} />
      </mesh>

      {/* Bottom chrome cap */}
      <mesh position={[0, -1.36, 0]}>
        <cylinderGeometry args={[0.24, 0.2, 0.18, 28]} />
        <meshStandardMaterial color={metalBase} metalness={0.9} roughness={0.18} />
      </mesh>

      {/* Orbiting translucent soundwave halo rings */}
      <mesh ref={ring1Ref} position={[0, 1.02, 0]}>
        <torusGeometry args={[1.08, 0.024, 16, 72]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.48}
          transparent
          opacity={0.72}
        />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 1.02, 0]}>
        <torusGeometry args={[1.28, 0.015, 12, 72]} />
        <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={0.55} transparent opacity={0.58} />
      </mesh>

      {/* Subtle floating translucent geometric accents */}
      <mesh position={[1.38, 1.25, -0.2]} rotation={[0.4, 0.6, 0.2]}>
        <octahedronGeometry args={[0.12, 0]} />
        <meshPhysicalMaterial color={isDark ? '#93C5FD' : '#60A5FA'} transparent opacity={0.55} roughness={0.1} metalness={0.2} />
      </mesh>
      <mesh position={[-1.34, 0.25, 0.35]} rotation={[0.8, 0.2, 0.5]}>
        <octahedronGeometry args={[0.09, 0]} />
        <meshPhysicalMaterial color={isDark ? '#34D399' : '#0F766E'} transparent opacity={0.5} roughness={0.12} metalness={0.2} />
      </mesh>
    </group>
  );
}

export default function HeroMic3D({ isDark = false }: { isDark?: boolean }) {
  return (
    <div
      className="w-full h-[300px] xl:h-[360px] relative select-none"
      style={{
        filter: isDark
          ? 'drop-shadow(0 26px 32px rgba(0, 0, 0, 0.45))'
          : 'drop-shadow(0 22px 28px rgba(15, 23, 42, 0.18))',
      }}
    >
      <Canvas
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0.08, 5.65], fov: 39 }}
        // Keep the translucent hero affordable on mobile GPUs while retaining
        // crisp rendering on high-density desktop displays.
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ffffff" />
        <pointLight position={[-4, -2, 3]} intensity={1.8} color={isDark ? '#6094FA' : '#93C5FD'} />
        <pointLight position={[3, -3, -3]} intensity={1.3} color={isDark ? '#34D399' : '#0F766E'} />
        <Environment resolution={128} frames={1}>
          <Lightformer form="ring" intensity={2} position={[0, 5, 3]} scale={8} color="#ffffff" />
          <Lightformer form="rect" intensity={1.5} position={[-5, 2, 2]} scale={[6, 6, 1]} color="#6094FA" />
          <Lightformer form="rect" intensity={1.4} position={[5, -2, 2]} scale={[6, 6, 1]} color="#0F766E" />
        </Environment>
        <Float speed={1.9} rotationIntensity={0.22} floatIntensity={0.45}>
          <TranslucentMicModel isDark={isDark} />
        </Float>
      </Canvas>
    </div>
  );
}
