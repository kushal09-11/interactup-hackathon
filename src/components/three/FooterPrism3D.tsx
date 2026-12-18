import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

function GlassPrismCore() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.55;
      outerRef.current.rotation.x = Math.sin(t * 0.7) * 0.25;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.9;
      innerRef.current.rotation.z += delta * 0.45;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.6;
      ringRef.current.rotation.x = Math.PI / 2.6 + Math.cos(t * 0.8) * 0.2;
    }
  });

  return (
    <group scale={1.15}>
      <mesh ref={outerRef}>
        <octahedronGeometry args={[1.05, 0]} />
        <meshPhysicalMaterial
          color="#fff7b8"
          transparent
          opacity={0.44}
          roughness={0.06}
          metalness={0.12}
          clearcoat={1}
          iridescence={1}
          iridescenceIOR={1.45}
        />
      </mesh>
      <mesh ref={innerRef}>
        <torusKnotGeometry args={[0.38, 0.11, 72, 16]} />
        <meshStandardMaterial
          color="#f6d400"
          emissive="#f6d400"
          emissiveIntensity={0.85}
          metalness={0.88}
          roughness={0.14}
        />
      </mesh>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.32, 0.04, 16, 64]} />
        <meshStandardMaterial color="#f5f5f5" metalness={0.95} roughness={0.1} />
      </mesh>
    </group>
  );
}

export default function FooterPrism3D() {
  return (
    <div
      className="w-full h-[140px] sm:h-[180px] lg:h-[220px] select-none"
      style={{ filter: 'drop-shadow(0 18px 26px rgba(0, 0, 0, 0.65))' }}
    >
      <Canvas
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 4.1], fov: 40 }}
        // The footer prism is decorative, so a lower pixel-ratio ceiling keeps
        // the long page scroll responsive on phones and integrated GPUs.
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 5, 4]} intensity={2.2} color="#f6d400" />
        <pointLight position={[-4, -2, 3]} intensity={1.8} color="#3fe0c5" />
        <Environment resolution={64} frames={1}>
          <Lightformer form="ring" intensity={2} position={[0, 4, 3]} scale={6} color="#f6d400" />
        </Environment>
        <Float speed={2.1} rotationIntensity={0.28} floatIntensity={0.35}>
          <GlassPrismCore />
        </Float>
      </Canvas>
    </div>
  );
}
