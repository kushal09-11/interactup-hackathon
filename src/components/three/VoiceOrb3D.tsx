import { useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type OrbStatus = 'ready' | 'countdown' | 'recording' | 'processing' | 'completed' | 'error';

interface VoiceOrbProps {
  audioLevelRef: MutableRefObject<number>;
  status: OrbStatus;
}

const COLOR_READY = new THREE.Color('#8b5cf6');
const COLOR_COUNTDOWN = new THREE.Color('#f59e0b');
const COLOR_RECORD_CALM = new THREE.Color('#22d3ee');
const COLOR_RECORD_LOUD = new THREE.Color('#34d399');
const COLOR_PROCESSING = new THREE.Color('#38bdf8');
const COLOR_COMPLETED = new THREE.Color('#34d399');
const COLOR_ERROR = new THREE.Color('#fb7185');

function ReactiveOrbMesh({ audioLevelRef, status }: VoiceOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const basePositionsRef = useRef<Float32Array | null>(null);

  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const posAttr = mesh.geometry.attributes.position as THREE.BufferAttribute;
    basePositionsRef.current = new Float32Array(posAttr.array);
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const level = audioLevelRef.current;
    const mesh = meshRef.current;
    const base = basePositionsRef.current;

    if (mesh && base) {
      const posAttr = mesh.geometry.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const amp =
        status === 'recording'
          ? 0.08 + level * 0.4
          : status === 'processing'
          ? 0.12
          : status === 'countdown'
          ? 0.14
          : 0.04;
      const speed = status === 'recording' ? 4.2 : status === 'processing' ? 3.0 : 1.5;

      for (let i = 0; i < arr.length; i += 3) {
        const bx = base[i];
        const by = base[i + 1];
        const bz = base[i + 2];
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
      mesh.geometry.computeVertexNormals();

      mesh.rotation.y = t * (status === 'processing' ? 0.9 : 0.35);
      mesh.rotation.x = Math.sin(t * 0.4) * 0.2;

      const mat = mesh.material as THREE.MeshStandardMaterial;
      const target =
        status === 'countdown'
          ? COLOR_COUNTDOWN
          : status === 'recording'
          ? level > 0.35
            ? COLOR_RECORD_LOUD
            : COLOR_RECORD_CALM
          : status === 'processing'
          ? COLOR_PROCESSING
          : status === 'completed'
          ? COLOR_COMPLETED
          : status === 'error'
          ? COLOR_ERROR
          : COLOR_READY;
      mat.emissive.lerp(target, 0.12);
      mat.color.lerp(target, 0.1);
    }

    if (ringRef.current) {
      const s = 1 + (status === 'recording' ? level * 0.3 : Math.sin(t * 2) * 0.04);
      ringRef.current.scale.set(s, s, s);
      ringRef.current.rotation.z = t * (status === 'processing' ? 1.4 : 0.55);
    }

    if (outerRingRef.current) {
      const s2 = 1 + (status === 'recording' ? level * 0.44 : Math.cos(t * 1.5) * 0.05);
      outerRingRef.current.scale.set(s2, s2, s2);
      outerRingRef.current.rotation.y = -t * 0.4;
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.32, 3]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={0.65}
          roughness={0.22}
          metalness={0.75}
          wireframe={status === 'recording' || status === 'processing'}
        />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI / 2.2, 0.2, 0]}>
        <torusGeometry args={[1.9, 0.018, 12, 96]} />
        <meshBasicMaterial color={status === 'recording' ? '#22d3ee' : status === 'error' ? '#fb7185' : '#a78bfa'} transparent opacity={0.55} />
      </mesh>
      <mesh ref={outerRingRef} rotation={[0.4, Math.PI / 3, 0]}>
        <torusGeometry args={[2.2, 0.01, 12, 96]} />
        <meshBasicMaterial color={status === 'completed' ? '#34d399' : '#60a5fa'} transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

export default function VoiceOrb3D({ audioLevelRef, status }: VoiceOrbProps) {
  return (
    <div className="w-full h-[250px] sm:h-[290px] relative">
      <Canvas camera={{ position: [0, 0, 4.9], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[5, 5, 5]} intensity={2.4} color="#22d3ee" />
        <pointLight position={[-5, -4, -3]} intensity={2.0} color="#8b5cf6" />
        <ReactiveOrbMesh audioLevelRef={audioLevelRef} status={status} />
      </Canvas>
    </div>
  );
}
