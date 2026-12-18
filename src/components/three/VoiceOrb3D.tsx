import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface VoiceOrbProps {
  audioLevel: number; // 0..1
  status: 'ready' | 'countdown' | 'recording' | 'completed';
}

function ReactiveOrbMesh({ audioLevel, status }: VoiceOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  // Store base vertex positions so we can organically ripple them on audioLevel
  const { geometry, basePositions } = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.32, 4);
    const posAttr = geo.attributes.position;
    const base = new Float32Array(posAttr.array.length);
    base.set(posAttr.array);
    return { geometry: geo, basePositions: base };
  }, []);

  const targetColor = useMemo(() => {
    if (status === 'countdown') return new THREE.Color('#f59e0b');
    if (status === 'recording') return new THREE.Color(audioLevel > 0.35 ? '#34d399' : '#22d3ee');
    if (status === 'completed') return new THREE.Color('#34d399');
    return new THREE.Color('#8b5cf6');
  }, [status, audioLevel]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const posAttr = geometry.attributes.position;
    const arr = posAttr.array as Float32Array;
    const amp = status === 'recording' ? 0.08 + audioLevel * 0.42 : status === 'countdown' ? 0.14 : 0.05;
    const speed = status === 'recording' ? 4.2 : 1.6;

    for (let i = 0; i < arr.length; i += 3) {
      const bx = basePositions[i];
      const by = basePositions[i + 1];
      const bz = basePositions[i + 2];
      const noise =
        Math.sin(bx * 3.1 + t * speed) *
        Math.cos(by * 2.9 + t * speed * 0.9) *
        Math.sin(bz * 3.3 - t * speed * 0.7);
      const scale = 1 + noise * amp;
      arr[i] = bx * scale;
      arr[i + 1] = by * scale;
      arr[i + 2] = bz * scale;
    }
    posAttr.needsUpdate = true;
    geometry.computeVertexNormals();

    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.35;
      meshRef.current.rotation.x = Math.sin(t * 0.4) * 0.2;
      const mat = meshRef.current.material as THREE.MeshStandardMaterial;
      mat.emissive.lerp(targetColor, 0.12);
      mat.color.lerp(targetColor, 0.1);
    }

    if (ringRef.current) {
      const s = 1 + (status === 'recording' ? audioLevel * 0.32 : Math.sin(t * 2) * 0.04);
      ringRef.current.scale.set(s, s, s);
      ringRef.current.rotation.z = t * 0.6;
    }

    if (outerRingRef.current) {
      const s2 = 1 + (status === 'recording' ? audioLevel * 0.48 : Math.cos(t * 1.5) * 0.05);
      outerRingRef.current.scale.set(s2, s2, s2);
      outerRingRef.current.rotation.y = -t * 0.4;
    }
  });

  return (
    <group>
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={0.65}
          roughness={0.22}
          metalness={0.75}
          wireframe={status === 'recording'}
        />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[1.9, 0.018, 12, 96]} />
        <meshBasicMaterial color={status === 'recording' ? '#22d3ee' : '#a78bfa'} transparent opacity={0.55} />
      </mesh>
      <mesh ref={outerRingRef} rotation={[0.4, Math.PI / 3, 0]}>
        <torusGeometry args={[2.2, 0.01, 12, 96]} />
        <meshBasicMaterial color={status === 'completed' ? '#34d399' : '#60a5fa'} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function VoiceOrb3D({ audioLevel, status }: VoiceOrbProps) {
  return (
    <div className="w-full h-[250px] sm:h-[290px] relative">
      <Canvas camera={{ position: [0, 0, 4.9], fov: 42 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={2.4} color="#22d3ee" />
        <pointLight position={[-5, -4, -3]} intensity={2.0} color="#8b5cf6" />
        <ReactiveOrbMesh audioLevel={audioLevel} status={status} />
      </Canvas>
    </div>
  );
}
