import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import type { Group } from 'three';

function createNetwork() {
  const count = 180;
  const positions = new Float32Array(count * 3);
  const points: THREE.Vector3[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = goldenAngle * i;
    const point = new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius).multiplyScalar(1.16);
    points.push(point);
    positions.set([point.x, point.y, point.z], i * 3);
  }
  const edges: number[] = [];
  for (let i = 0; i < count; i += 1) {
    for (let j = i + 1; j < count; j += 1) {
      const distance = points[i].distanceTo(points[j]);
      if (distance < 0.31 && (i * 7 + j * 3) % 5 === 0) {
        edges.push(points[i].x, points[i].y, points[i].z, points[j].x, points[j].y, points[j].z);
      }
    }
  }
  const pointGeometry = new THREE.BufferGeometry();
  pointGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const edgeGeometry = new THREE.BufferGeometry();
  edgeGeometry.setAttribute('position', new THREE.Float32BufferAttribute(edges, 3));
  return { pointGeometry, edgeGeometry };
}

function NetworkCore() {
  const group = useRef<Group>(null);
  const { pointGeometry, edgeGeometry } = useMemo(createNetwork, []);
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.11;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -state.pointer.y * 0.15, 2.1, delta);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -state.pointer.x * 0.12, 2.1, delta);
  });
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[0.92, 40, 40]} />
        <meshStandardMaterial color="#082138" emissive="#06304a" emissiveIntensity={0.34} transparent opacity={0.42} metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.94, 24, 24]} />
        <meshBasicMaterial color="#00d9ff" wireframe transparent opacity={0.08} />
      </mesh>
      <lineSegments geometry={edgeGeometry}>
        <lineBasicMaterial color="#4a9eff" transparent opacity={0.43} />
      </lineSegments>
      <points geometry={pointGeometry}>
        <pointsMaterial color="#88edff" size={0.035} sizeAttenuation transparent opacity={0.95} />
      </points>
      <mesh position={[0.08, 0.1, 1.16]}>
        <sphereGeometry args={[0.047, 12, 12]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}

export default function NeuralScene() {
  return (
    <div className="neural-canvas" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4], fov: 42 }} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
        <ambientLight intensity={0.8} />
        <pointLight color="#00d9ff" intensity={4} position={[2, 2, 3]} />
        <pointLight color="#8257ff" intensity={2.3} position={[-2, -1, -2]} />
        <Float speed={0.7} rotationIntensity={0.08} floatIntensity={0.1} floatingRange={[-0.04, 0.04]}>
          <NetworkCore />
        </Float>
      </Canvas>
    </div>
  );
}
