import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line } from '@react-three/drei';
import { RotateCcw } from 'lucide-react';
import * as THREE from 'three';
import { INDIA_CITY_NODES } from '../../data/partnerships';

function to3D(x: number, y: number): [number, number, number] {
  return [(x - 42) * 0.068, 0, (y - 50) * 0.068];
}

// Stylized India polygon points mapped in the same 0..100 coordinate space
const INDIA_OUTLINE_2D: [number, number][] = [
  [34, 8], [40, 12], [44, 19], [48, 26], [56, 30], [67, 30], [74, 28],
  [82, 33], [79, 41], [72, 43], [67, 46], [62, 52], [53, 59], [46, 68],
  [41, 79], [36, 90], [32, 84], [27, 72], [22, 58], [18, 49], [16, 40],
  [21, 33], [26, 26], [29, 17], [34, 8],
];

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

  const indiaOutline = useMemo(
    () => INDIA_OUTLINE_2D.map(([x, y]) => {
      const [px, , pz] = to3D(x, y);
      return [px, 0.03, pz] as [number, number, number];
    }),
    []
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
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.22) * 0.14;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.42, -0.1, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <cylinderGeometry args={[2.95, 3.05, 0.08, 48]} />
        <meshStandardMaterial color="#0F131A" emissive="#172554" emissiveIntensity={0.48} roughness={0.4} metalness={0.6} />
      </mesh>
      <gridHelper args={[5.4, 14, '#6094FA', '#334155']} position={[0, 0.005, 0]} />

      {/* Stylized India perimeter */}
      <Line points={indiaOutline} color="#6094FA" lineWidth={1.8} transparent opacity={0.78} />

      {/* City Pillars */}
      {cityPositions.map((city) => {
        const height = city.isActive ? (city.id === 'delhi' ? 0.95 : 0.65) : 0.22;
        const color = city.isActive ? (city.id === 'delhi' ? '#DBEAFE' : '#6094FA') : '#475569';
        return (
          <group key={city.id} position={city.pos}>
            <mesh position={[0, height / 2, 0]}>
              <cylinderGeometry args={[0.04, 0.07, height, 12]} />
              <meshBasicMaterial color={color} transparent opacity={city.isActive ? 0.92 : 0.4} />
            </mesh>
            <mesh position={[0, height, 0]}>
              <sphereGeometry args={[city.isActive ? 0.095 : 0.05, 14, 14]} />
              <meshBasicMaterial color={color} />
            </mesh>
          </group>
        );
      })}

      {/* Pan-India Arcs */}
      {connections.map((pts, idx) => (
        <Line key={idx} points={pts} color="#34D399" lineWidth={1.6} transparent opacity={0.85} />
      ))}
    </group>
  );
}

export default function IndiaCampusMap3D({ activeCities }: { activeCities: string[] }) {
  const controlsRef = useRef<{ reset: () => void } | null>(null);

  return (
    <div className="w-full h-[270px] sm:h-[310px] overflow-hidden bg-[#0F131A] border border-white/10 relative">
      <button
        type="button"
        onClick={() => controlsRef.current?.reset()}
        aria-label="Reset map view"
        title="Reset map view"
        className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 bg-[#161B25]/90 border border-white/15 text-[11px] font-semibold text-[#F2EFE9] hover:text-[#6094FA] cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" /> Reset
      </button>
      <Canvas camera={{ position: [0, 3.25, 4.5], fov: 42 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.82} />
        <pointLight position={[4, 6, 4]} intensity={2.1} color="#6094FA" />
        <pointLight position={[-4, 4, -4]} intensity={1.5} color="#0F766E" />
        <IndiaNetworkScene activeCities={activeCities} />
        <OrbitControls
          ref={controlsRef as never}
          enableZoom={true}
          minDistance={3.2}
          maxDistance={6.5}
          enablePan={false}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={Math.PI / 6}
        />
      </Canvas>
    </div>
  );
}
