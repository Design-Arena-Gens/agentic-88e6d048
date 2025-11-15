"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function createRandomGenerator(seed = 1) {
  let currentSeed = seed;
  return () => {
    const x = Math.sin(currentSeed) * 10000;
    currentSeed += 1;
    return x - Math.floor(x);
  };
}

function WireSphere() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.12;
    ref.current.rotation.x += delta * 0.05;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.65, 32, 32]} />
      <meshBasicMaterial color="#7fb8ff" wireframe transparent opacity={0.45} />
    </mesh>
  );
}

function FlowLines() {
  const getRandomValue = useMemo(() => createRandomGenerator(11), []);
  const material = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: new THREE.Color("#c2dcff"),
        transparent: true,
        opacity: 0.7,
      }),
    []
  );

  const geometry = useMemo(() => {
    const curves: THREE.Vector3[][] = [];
    const radius = 1.45;
    const segments = 68;
    for (let i = 0; i < 40; i += 1) {
      const theta = Math.PI * getRandomValue();
      const phi = Math.PI * 2 * getRandomValue();
      const start = new THREE.Vector3().setFromSphericalCoords(radius, theta, phi);
      const scale = 1.02 + getRandomValue() * 0.33;
      const end = start.clone().multiplyScalar(scale);
      const midOffset = getRandomValue() * 0.4 - 0.2;
      const mid = start.clone().lerp(end, 0.5).addScalar(midOffset);
      const curve = new THREE.CatmullRomCurve3([start, mid, end]);
      const points = curve.getPoints(segments);
      curves.push(points);
    }
    const merged = new THREE.BufferGeometry();
    const positions = new Float32Array(curves.length * segments * 3);
    curves.forEach((points, i) => {
      points.forEach((point, j) => {
        const idx = i * segments * 3 + j * 3;
        positions[idx] = point.x;
        positions[idx + 1] = point.y;
        positions[idx + 2] = point.z;
      });
    });
    merged.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return merged;
  }, [getRandomValue]);

  return <lineSegments args={[geometry, material]} />;
}

function SignalPoints() {
  const getRandomValue = useMemo(() => createRandomGenerator(29), []);
  const pointsRef = useRef<THREE.Points>(null);
  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#ffffff",
        size: 0.03,
        transparent: true,
        opacity: 0.75,
      }),
    []
  );
  const geometry = useMemo(() => {
    const coords: number[] = [];
    const spread = 3.5;
    let generated = 0;
    while (generated < 500) {
      const x = (getRandomValue() * 2 - 1) * spread;
      const y = (getRandomValue() * 2 - 1) * spread;
      const z = (getRandomValue() * 2 - 1) * spread;
      const length = Math.sqrt(x * x + y * y + z * z);
      if (length < 1.1 || length > 2.2) {
        continue;
      }
      coords.push(x, y, z);
      generated += 1;
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(coords, 3)
    );
    return buffer;
  }, [getRandomValue]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const material = pointsRef.current.material as THREE.PointsMaterial;
    material.opacity = 0.5 + Math.sin(state.clock.elapsedTime * 1.2) * 0.25;
  });

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
      material={material}
    />
  );
}

export default function TrustGlobe() {
  return (
    <div className="relative h-[360px] w-[360px] overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 shadow-[0_0_60px_rgba(96,157,255,0.25)] backdrop-blur-2xl">
      <Canvas camera={{ position: [0, 0, 5], fov: 30 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[5, 5, 5]} intensity={8} />
        <pointLight position={[-3, -4, -2]} intensity={3} color="#6aa8ff" />
        <Suspense fallback={null}>
          <FlowLines />
          <WireSphere />
          <SignalPoints />
        </Suspense>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.7} />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(98,152,255,0.25),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-x-8 bottom-6 rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-xs text-white/70 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <span className="font-medium uppercase tracking-[0.4em]">
            SIGNAL TRUST GRID
          </span>
          <span className="text-white/50">27 custodians online</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3 text-[0.7rem]">
          <div>
            <p className="text-white/40">Latency</p>
            <p className="text-white">21.4 ms</p>
          </div>
          <div>
            <p className="text-white/40">Cold Vault</p>
            <p className="text-white">99.998%</p>
          </div>
          <div>
            <p className="text-white/40">Audit Trail</p>
            <p className="text-white">4.2M entries</p>
          </div>
        </div>
      </div>
    </div>
  );
}
