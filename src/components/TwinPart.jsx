import React from "react";
import { Html, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useMemo, useRef } from "react";
import { useTwinStore } from "../store/useTwinStore.js";

const statusColor = {
  normal: "#22c55e",
  warning: "#f59e0b",
  critical: "#ef4444",
  offline: "#64748b"
};

function GeometryForType({ type, scale, color, isOffline, isSelected, status }) {
  const materialProps = {
    color: isOffline ? "#475569" : color,
    emissive: isSelected ? "#38bdf8" : statusColor[status],
    emissiveIntensity: isSelected ? 0.55 : status === "critical" ? 0.5 : 0.15,
    transparent: true,
    opacity: isOffline ? 0.42 : 1,
    roughness: type === "sensor" ? 0.22 : 0.32,
    metalness: type === "sensor" ? 0.28 : 0.56
  };

  if (type === "motor") {
    return (
      <group>
        <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[scale[0], scale[0], 0.42, 48]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
        <mesh castShadow rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[scale[0] * 0.72, 0.025, 12, 48]} />
          <meshStandardMaterial color="#e5e7eb" metalness={0.92} roughness={0.18} />
        </mesh>
      </group>
    );
  }

  if (type === "sensor") {
    return (
      <group>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[scale[0], 28, 18]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
        <mesh position={[0, 0, scale[0] * 0.82]} castShadow>
          <sphereGeometry args={[scale[0] * 0.38, 18, 12]} />
          <meshStandardMaterial color="#e0f2fe" emissive={statusColor[status]} emissiveIntensity={0.5} />
        </mesh>
      </group>
    );
  }

  return (
    <RoundedBox args={scale} radius={0.06} smoothness={5}>
      <meshStandardMaterial {...materialProps} />
    </RoundedBox>
  );
}

export default function TwinPart({ component }) {
  const partRef = useRef();
  const pulseRef = useRef();
  const selectedId = useTwinStore((state) => state.selectedId);
  const explodedView = useTwinStore((state) => state.explodedView);
  const selectComponent = useTwinStore((state) => state.selectComponent);
  const isSelected = selectedId === component.id;
  const isOffline = component.status === "offline";

  const position = useMemo(() => {
    const multiplier = explodedView ? 1.28 : 1;
    return [component.position[0] * multiplier, component.position[1] + (explodedView ? 0.18 : 0), component.position[2] * multiplier];
  }, [component.position, explodedView]);

  useEffect(() => {
    if (!partRef.current) return;
    partRef.current.scale.set(0.01, 0.01, 0.01);
    gsap.to(partRef.current.scale, {
      x: 1,
      y: 1,
      z: 1,
      duration: 0.65,
      delay: Math.random() * 0.25,
      ease: "back.out(1.8)"
    });
  }, []);

  useFrame(({ clock }) => {
    if (!pulseRef.current) return;
    const pulse = component.status === "critical" ? 0.55 + Math.sin(clock.elapsedTime * 7) * 0.35 : 0.35;
    pulseRef.current.material.opacity = isSelected ? 0.72 : pulse;
    pulseRef.current.scale.setScalar(isSelected ? 1.45 : 1.08 + pulse * 0.22);
  });

  if (!component.visible) return null;

  return (
    <group ref={partRef} position={position} onClick={(event) => {
      event.stopPropagation();
      selectComponent(component.id);
    }}>
      <GeometryForType
        type={component.type}
        scale={component.scale}
        color={component.color}
        isOffline={isOffline}
        isSelected={isSelected}
        status={component.status}
      />

      <mesh ref={pulseRef} position={[0, component.type === "sensor" ? 0.16 : 0.32, 0]}>
        <sphereGeometry args={[component.type === "sensor" ? 0.14 : 0.1, 24, 16]} />
        <meshBasicMaterial color={statusColor[component.status]} transparent opacity={0.35} depthWrite={false} />
      </mesh>

      {isSelected && (
        <Html center distanceFactor={8} position={[0, 0.62, 0]}>
          <span className="scene-label">{component.name}</span>
        </Html>
      )}
    </group>
  );
}
