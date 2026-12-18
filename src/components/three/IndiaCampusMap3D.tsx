import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line } from '@react-three/drei';
import * as THREE from 'three';
import { INDIA_CITY_NODES } from '../../data/partnerships';

function to3D(x: number, y: number): [number, number, number] {
  // Map 0..100 SVG space into centered 3D plane (-2.6..2.6, 0, -2.6..2.6)
  return [(x - 42) * 0.068, 0, (y - 50) * 0.068];
}

function IndiaNetworkScene({ activeCities }: { activeCities: string[] }) {
  const groupRef = useRef<THREE.Group>(null);

  const cityPositions = useMemo(
    () =>
      INDIA_CITY_NODES.map((c) => ({
        ...c,
        pos: to3D(c.x, c.y),
        isActive: activeCities.includes(c.id),
      })),
    [activeCities]
  );

  const connections = useMemo(() => {
    const delhi = cityPositions.find((c) => c.id === 'delhi');
    if (!delhi) return [];
    return cityPositions
      .filter((c) => c.id !== 'delhi' && c.isActive)
      .map((target) => {
        const start = new THREE.Vector3(...delhi.pos);
        const end = new THREE.Vector3(...target.pos);
        const mid = start.clone().add(end).multiplyScalar(0.5);
        mid.y += 0.65;
        const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
        return curve.getPoints(24).map((p) => [p.x, p.y, p.z] as [number, number, number]);
      });
  }, [cityPositions]);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.25) * 0.16;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.45, -0.15, 0]}>
      {/* Base holographic grid disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <cylinderGeometry args={[2.75, 2.85, 0.08, 48]} />
        <meshStandardMaterial color="#0f172a" emissive="#1e1b4b" emissiveIntensity={0.45} roughness={0.4} metalness={0.6} />
      </mesh>
      <gridHelper args={[5.2, 16, '#22d3ee', '#334155']} position={[0, 0.005, 0]} />

      {/* City Pillars */}
      {cityPositions.map((city) => {
        const height = city.isActive ? (city.id === 'delhi' ? 0.95 : 0.65) : 0.22;
        const color = city.isActive ? (city.id === 'delhi' ? '#fbbf24' : '#22d3ee') : '#475569';
        return (
          <group key={city.id} position={city.pos}>
            <mesh position={[0, height / 2, 0]}>
              <cylinderGeometry args={[0.04, 0.07, height, 12]} />
              <meshBasicMaterial color={color} transparent opacity={city.isActive ? 0.9 : 0.4} />
            </mesh>
            <mesh position={[0, height, 0]}>
              <sphereGeometry args={[city.isActive ? 0.09 : 0.05, 14, 14]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        );
      })}

      {/* Animated Pan-India Arcs */}
      {connections.map((pts, idx) => (
        <Line key={idx} points={pts} color="#34d399" lineWidth={1.6} transparent opacity={0.85} />
      ))}
    </group>
  );
}

export default function IndiaCampusMap3D({ activeCities }: { activeCities: string[] }) {
  return (
    <div className="w-full h-[270px] sm:h-[310px] rounded-2xl overflow-hidden bg-slate-950/70 border border-white/10">
      <Canvas camera={{ position: [0, 3.2, 4.4], fov: 42 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.8} />
        <pointLight position={[4, 6, 4]} intensity={2} color="#22d3ee" />
        <pointLight position={[-4, 4, -4]} intensity={1.5} color="#8b5cf6" />
        <IndiaNetworkScene activeCities={activeCities} />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.2} minPolarAngle={Math.PI / 6} />
      </Canvas>
    </div>
  );
}
