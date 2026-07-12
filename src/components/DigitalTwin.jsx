import React from "react";
import * as THREE from "three";
import TwinPart from "./TwinPart.jsx";
import { useTwinStore } from "../store/useTwinStore.js";

function Tube({ from, to, radius = 0.035, color = "#dbeafe", metalness = 0.7 }) {
  const start = new THREE.Vector3(...from);
  const end = new THREE.Vector3(...to);
  const midpoint = start.clone().add(end).multiplyScalar(0.5);
  const direction = end.clone().sub(start);
  const length = direction.length();
  const quaternion = new THREE.Quaternion().setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.clone().normalize()
  );

  return (
    <mesh position={midpoint} quaternion={quaternion} castShadow>
      <cylinderGeometry args={[radius, radius, length, 24]} />
      <meshStandardMaterial color={color} metalness={metalness} roughness={0.18} />
    </mesh>
  );
}

function Wheel({ position }) {
  const spokes = Array.from({ length: 18 }, (_, index) => (index / 18) * Math.PI * 2);

  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <mesh castShadow receiveShadow>
        <torusGeometry args={[0.54, 0.075, 20, 96]} />
        <meshStandardMaterial color="#111827" roughness={0.5} metalness={0.18} />
      </mesh>
      <mesh castShadow>
        <torusGeometry args={[0.43, 0.018, 12, 72]} />
        <meshStandardMaterial color="#d9e7ef" roughness={0.18} metalness={0.9} />
      </mesh>
      <mesh castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.035, 48]} />
        <meshStandardMaterial color="#9ca3af" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.03]} castShadow>
        <cylinderGeometry args={[0.26, 0.26, 0.012, 48]} />
        <meshStandardMaterial color="#e5e7eb" metalness={0.85} roughness={0.28} transparent opacity={0.72} />
      </mesh>
      {spokes.map((angle) => (
        <mesh key={angle} position={[Math.cos(angle) * 0.22, Math.sin(angle) * 0.22, 0]} rotation={[0, 0, angle]} castShadow>
          <boxGeometry args={[0.42, 0.008, 0.008]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.18} />
        </mesh>
      ))}
    </group>
  );
}

function BikeSkeleton() {
  return (
    <group>
      <Wheel position={[-1.65, 0.52, 0]} />
      <Wheel position={[1.65, 0.52, 0]} />

      <Tube from={[-1.65, 0.52, 0]} to={[-0.35, 1.25, 0]} radius={0.04} color="#ecfeff" />
      <Tube from={[1.65, 0.52, 0]} to={[-0.35, 1.25, 0]} radius={0.04} color="#ecfeff" />
      <Tube from={[-1.65, 0.52, 0]} to={[0.28, 0.58, 0]} radius={0.038} color="#c7d2fe" />
      <Tube from={[1.65, 0.52, 0]} to={[0.28, 0.58, 0]} radius={0.038} color="#c7d2fe" />
      <Tube from={[-0.35, 1.25, 0]} to={[0.28, 0.58, 0]} radius={0.045} color="#f8fafc" />
      <Tube from={[1.65, 0.52, 0]} to={[1.2, 1.24, 0]} radius={0.05} color="#e2e8f0" />
      <Tube from={[-1.65, 0.52, 0]} to={[-1.95, 1.18, 0]} radius={0.05} color="#e2e8f0" />
      <Tube from={[-1.95, 1.18, 0]} to={[-1.78, 1.58, 0]} radius={0.04} color="#f8fafc" />
      <Tube from={[-2.16, 1.58, 0]} to={[-1.4, 1.58, 0]} radius={0.032} color="#f8fafc" />

      <mesh position={[0.18, 1.55, 0]} castShadow>
        <boxGeometry args={[0.72, 0.09, 0.34]} />
        <meshStandardMaterial color="#111827" roughness={0.48} metalness={0.1} />
      </mesh>

      <mesh position={[-2.08, 1.3, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <cylinderGeometry args={[0.13, 0.13, 0.18, 32]} />
        <meshStandardMaterial color="#facc15" emissive="#fde047" emissiveIntensity={0.45} roughness={0.18} />
      </mesh>

      <mesh position={[1.62, 1.04, -0.26]} rotation={[0.1, 0, -0.35]} castShadow>
        <boxGeometry args={[0.62, 0.07, 0.18]} />
        <meshStandardMaterial color="#0f172a" roughness={0.38} />
      </mesh>

      <mesh position={[-0.08, 0.2, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.08, 2.05]} />
        <meshStandardMaterial color="#172033" roughness={0.72} metalness={0.08} />
      </mesh>
    </group>
  );
}

export default function DigitalTwin() {
  const components = useTwinStore((state) => state.asset.components);

  return (
    <group>
      <BikeSkeleton />
      {components.map((component) => (
        <TwinPart key={component.id} component={component} />
      ))}
    </group>
  );
}
