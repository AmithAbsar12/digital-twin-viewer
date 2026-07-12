import React from "react";
import { Environment, Grid, OrbitControls, ContactShadows } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import DigitalTwin from "./DigitalTwin.jsx";
import { useTwinStore } from "../store/useTwinStore.js";

const defaultCamera = {
  position: new THREE.Vector3(6, 3.4, 6.4),
  target: new THREE.Vector3(0, 0.75, 0)
};

function CameraDirector({ controlsRef, resetCameraSignal }) {
  const { camera } = useThree();
  const selectedId = useTwinStore((state) => state.selectedId);
  const components = useTwinStore((state) => state.asset.components);

  useEffect(() => {
    const selected = components.find((component) => component.id === selectedId);
    if (!selected || !controlsRef.current) return;

    const target = new THREE.Vector3(...selected.position);
    const cameraPosition = target.clone().add(new THREE.Vector3(2.1, 1.2, 2.25));

    gsap.to(camera.position, {
      x: cameraPosition.x,
      y: cameraPosition.y,
      z: cameraPosition.z,
      duration: 0.85,
      ease: "power3.out"
    });

    gsap.to(controlsRef.current.target, {
      x: target.x,
      y: target.y,
      z: target.z,
      duration: 0.85,
      ease: "power3.out",
      onUpdate: () => controlsRef.current?.update()
    });
  }, [camera, selectedId, components, controlsRef]);

  useEffect(() => {
    if (!controlsRef.current) return;

    gsap.to(camera.position, {
      x: defaultCamera.position.x,
      y: defaultCamera.position.y,
      z: defaultCamera.position.z,
      duration: 0.9,
      ease: "power3.inOut"
    });

    gsap.to(controlsRef.current.target, {
      x: defaultCamera.target.x,
      y: defaultCamera.target.y,
      z: defaultCamera.target.z,
      duration: 0.9,
      ease: "power3.inOut",
      onUpdate: () => controlsRef.current?.update()
    });
  }, [camera, controlsRef, resetCameraSignal]);

  return null;
}

export default function Scene({ resetCameraSignal }) {
  const controlsRef = useRef();
  const groupRef = useRef();
  const theme = useTwinStore((state) => state.theme);
  const inspectionMode = useTwinStore((state) => state.inspectionMode);

  useFrame((_, delta) => {
    if (inspectionMode && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
    }
  });

  return (
    <>
      <color attach="background" args={[theme === "night" ? "#08111f" : "#eef6fb"]} />
      <ambientLight intensity={theme === "night" ? 0.42 : 0.82} />
      <directionalLight castShadow position={[4, 6, 4]} intensity={theme === "night" ? 2.6 : 1.7} />
      <spotLight position={[-4, 5, -3]} angle={0.45} penumbra={0.6} intensity={theme === "night" ? 2.4 : 1.2} />
      <pointLight position={[-2.4, 1.7, 1.6]} color="#67e8f9" intensity={theme === "night" ? 2.8 : 0.9} distance={5} />
      <pointLight position={[2.2, 1.2, -1.6]} color="#facc15" intensity={theme === "night" ? 1.6 : 0.5} distance={4} />

      <group ref={groupRef}>
        <DigitalTwin />
      </group>

      <Grid
        position={[0, 0.035, 0]}
        args={[10, 10]}
        cellSize={0.6}
        cellThickness={0.7}
        sectionSize={3}
        sectionThickness={1}
        cellColor={theme === "night" ? "#1d4ed8" : "#94a3b8"}
        sectionColor={theme === "night" ? "#38bdf8" : "#64748b"}
        fadeDistance={12}
        fadeStrength={1.2}
      />
      <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={8} blur={2.4} />
      <Environment preset={theme === "night" ? "night" : "city"} />
      <OrbitControls ref={controlsRef} enableDamping dampingFactor={0.08} minDistance={2.5} maxDistance={10} />
      <CameraDirector controlsRef={controlsRef} resetCameraSignal={resetCameraSignal} />
    </>
  );
}
