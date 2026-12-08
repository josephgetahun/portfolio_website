"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const COUNT = 110;

function Network({ active }: { active: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const velocities = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      velocities[i * 3] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;
    }
    return { positions, velocities };
  }, []);

  const linePositions = useMemo(() => new Float32Array(COUNT * COUNT * 6), []);

  useFrame(() => {
    if (!active) return;
    const pts = pointsRef.current;
    const lines = linesRef.current;
    if (!pts || !lines) return;

    const pos = pts.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] += velocities[i * 3];
      pos[i * 3 + 1] += velocities[i * 3 + 1];
      pos[i * 3 + 2] += velocities[i * 3 + 2];
      for (let a = 0; a < 3; a++) {
        const idx = i * 3 + a;
        const limit = a === 2 ? 2.2 : a === 1 ? 2.6 : 4.2;
        if (pos[idx] > limit || pos[idx] < -limit) velocities[idx] *= -1;
      }
    }
    pts.geometry.attributes.position.needsUpdate = true;

    let cursor = 0;
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 1.35) {
          linePositions[cursor++] = pos[i * 3];
          linePositions[cursor++] = pos[i * 3 + 1];
          linePositions[cursor++] = pos[i * 3 + 2];
          linePositions[cursor++] = pos[j * 3];
          linePositions[cursor++] = pos[j * 3 + 1];
          linePositions[cursor++] = pos[j * 3 + 2];
        }
      }
    }
    lines.geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions.slice(0, Math.max(cursor, 6)), 3),
    );
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#00d4ff"
          size={0.045}
          sizeAttenuation
          transparent
          opacity={0.9}
          depthWrite={false}
        />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry />
        <lineBasicMaterial
          color="#3b82f6"
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </lineSegments>
    </>
  );
}

export function ParticleField() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const update = (visible: boolean) => {
      setActive(visible && document.visibilityState === "visible");
    };

    const io = new IntersectionObserver(
      ([entry]) => update(entry.isIntersecting),
      { threshold: 0.05 },
    );
    io.observe(el);

    const onVis = () => {
      const rect = el.getBoundingClientRect();
      const onScreen = rect.bottom > 0 && rect.top < window.innerHeight;
      update(onScreen);
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
        frameloop={active ? "always" : "never"}
      >
        <Network active={active} />
      </Canvas>
    </div>
  );
}
