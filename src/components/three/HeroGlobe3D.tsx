import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Line } from '@react-three/drei';
import * as THREE from 'three';

function latLonToVec3(lat: number, lon: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return [x, y, z];
}

// Major campus & global hubs (heavy Pan-India cluster + global delegates)
const CAMPUS_COORDS: { lat: number; lon: number; major?: boolean }[] = [
  { lat: 28.61, lon: 77.2, major: true }, // Delhi NCR
  { lat: 19.07, lon: 72.87, major: true }, // Mumbai
  { lat: 12.97, lon: 77.59, major: true }, // Bengaluru
  { lat: 18.52, lon: 73.85, major: true }, // Pune
  { lat: 22.57, lon: 88.36, major: true }, // Kolkata
  { lat: 17.38, lon: 78.48, major: true }, // Hyderabad
  { lat: 26.91, lon: 75.78 }, // Jaipur
  { lat: 13.08, lon: 80.27 }, // Chennai
  { lat: 23.02, lon: 72.57 }, // Ahmedabad
  { lat: 30.73, lon: 76.77 }, // Chandigarh
  { lat: 26.84, lon: 80.94 }, // Lucknow
  { lat: 21.14, lon: 79.08 }, // Nagpur
  { lat: 25.59, lon: 85.13 }, // Patna
  { lat: 20.29, lon: 85.82 }, // Bhubaneswar
  { lat: 11.01, lon: 76.95 }, // Coimbatore
  { lat: 9.93, lon: 76.26 }, // Kochi
  { lat: 22.71, lon: 75.85 }, // Indore
  { lat: 26.14, lon: 91.73 }, // Guwahati
  // Global delegate hubs
  { lat: 51.5, lon: -0.12, major: true }, // London
  { lat: 25.2, lon: 55.27, major: true }, // Dubai
  { lat: 1.35, lon: 103.81, major: true }, // Singapore
  { lat: 40.71, lon: -74.0, major: true }, // New York
  { lat: 43.65, lon: -79.38 }, // Toronto
  { lat: 35.67, lon: 139.65 }, // Tokyo
  { lat: -33.86, lon: 151.2 }, // Sydney
  { lat: 52.52, lon: 13.4 }, // Berlin
];

function GlobeCore({ accentColor }: { accentColor: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);

  const nodes = useMemo(() => {
    const base = CAMPUS_COORDS.map((c) => ({
      pos: latLonToVec3(c.lat, c.lon, 1.68),
      major: Boolean(c.major),
    }));
    // Add extra ambient campus nodes around India & world to represent 45+ chapters
    for (let i = 0; i < 24; i++) {
      const lat = (i % 2 === 0 ? 15 + (i * 1.1) % 18 : -25 + (i * 7) % 70);
      const lon = (i % 2 === 0 ? 70 + (i * 1.7) % 18 : -90 + (i * 23) % 210);
      base.push({ pos: latLonToVec3(lat, lon, 1.68), major: false });
    }
    return base;
  }, []);

  const arcs = useMemo(() => {
    const delhi = latLonToVec3(28.61, 77.2, 1.68);
    const targets = [
      latLonToVec3(19.07, 72.87, 1.68),
      latLonToVec3(12.97, 77.59, 1.68),
      latLonToVec3(22.57, 88.36, 1.68),
      latLonToVec3(51.5, -0.12, 1.68),
      latLonToVec3(1.35, 103.81, 1.68),
      latLonToVec3(25.2, 55.27, 1.68),
      latLonToVec3(40.71, -74.0, 1.68),
    ];
    return targets.map((t) => {
      const vStart = new THREE.Vector3(...delhi);
      const vEnd = new THREE.Vector3(...t);
      const mid = vStart.clone().add(vEnd).multiplyScalar(0.5).normalize().multiplyScalar(2.18);
      const curve = new THREE.QuadraticBezierCurve3(vStart, mid, vEnd);
      return curve.getPoints(28).map((p) => [p.x, p.y, p.z] as [number, number, number]);
    });
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.16;
    }
    if (ringRef1.current) {
      ringRef1.current.rotation.z += delta * 0.22;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.x -= delta * 0.15;
    }
  });

  const colorObj = useMemo(() => new THREE.Color(accentColor), [accentColor]);

  return (
    <group>
      {/* Initial rotation faces India toward camera */}
      <group ref={groupRef} rotation={[0.28, -2.2, 0.08]}>
        {/* Inner glowing core */}
        <mesh>
          <sphereGeometry args={[1.58, 36, 36]} />
          <meshStandardMaterial
            color="#0b132b"
            emissive="#1e1b4b"
            emissiveIntensity={0.6}
            roughness={0.55}
            metalness={0.35}
          />
        </mesh>

        {/* Geodesic neon wireframe */}
        <mesh>
          <icosahedronGeometry args={[1.66, 3]} />
          <meshBasicMaterial color={colorObj} wireframe transparent opacity={0.28} />
        </mesh>

        {/* 45+ Glowing Campus & Delegate Nodes */}
        {nodes.map((node, i) => (
          <mesh key={i} position={node.pos}>
            <sphereGeometry args={[node.major ? 0.048 : 0.028, 12, 12]} />
            <meshBasicMaterial color={node.major ? '#fde047' : accentColor} />
          </mesh>
        ))}

        {/* Signal Arcs radiating from Delhi NCR HQ */}
        {arcs.map((pts, idx) => (
          <Line key={idx} points={pts} color={idx < 3 ? '#34d399' : accentColor} lineWidth={1.3} transparent opacity={0.7} />
        ))}
      </group>

      {/* Outer orbital halo rings */}
      <mesh ref={ringRef1} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[2.18, 0.012, 12, 100]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.55} />
      </mesh>
      <mesh ref={ringRef2} rotation={[Math.PI / 3.2, -0.5, 0.4]}>
        <torusGeometry args={[2.42, 0.008, 12, 100]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.38} />
      </mesh>
    </group>
  );
}

export default function HeroGlobe3D({ accentColor = '#22d3ee' }: { accentColor?: string }) {
  return (
    <div className="w-full h-full min-h-[340px] sm:min-h-[420px] relative select-none">
      <Canvas camera={{ position: [0, 0.2, 5.4], fov: 44 }} dpr={[1, 1.75]}>
        <ambientLight intensity={0.7} />
        <pointLight position={[6, 6, 6]} intensity={2.2} color="#22d3ee" />
        <pointLight position={[-6, -4, -5]} intensity={1.8} color="#8b5cf6" />
        <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.35}>
          <GlobeCore accentColor={accentColor} />
        </Float>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} rotateSpeed={0.65} />
      </Canvas>
    </div>
  );
}
