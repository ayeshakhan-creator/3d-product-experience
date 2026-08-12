"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useState } from "react";

function Product({ color }: { color: string }) {
  return (
    <group>
      {/* Main product body */}
      <mesh castShadow>
        <cylinderGeometry args={[1.5, 1.5, 2.8, 64]} />
        <meshStandardMaterial
          color={color}
          metalness={0.25}
          roughness={0.3}
        />
      </mesh>

      {/* Top */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[1.25, 1.25, 0.25, 64]} />
        <meshStandardMaterial
          color="#eeeeee"
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>

      {/* Bottom */}
      <mesh position={[0, -1.5, 0]} castShadow>
        <cylinderGeometry args={[1.3, 1.3, 0.2, 64]} />
        <meshStandardMaterial
          color="#222222"
          metalness={0.4}
          roughness={0.3}
        />
      </mesh>
    </group>
  );
}

export default function Home() {
  const [color, setColor] = useState("#7c3aed");

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 py-10 lg:flex-row lg:gap-12">
        
        {/* Text + Controls */}
        <div className="z-10 w-full max-w-md text-center lg:text-left">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-violet-400">
            3D Product Experience
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Customize Your Product
          </h1>

          <p className="mt-5 text-slate-400">
            Explore the product in 3D. Rotate, zoom, and change its color
            using the controls below.
          </p>

          <div className="mt-8">
            <p className="mb-3 text-sm font-medium text-slate-300">
              Choose a color
            </p>

            <div className="flex justify-center gap-3 lg:justify-start">
              {[
                "#7c3aed",
                "#2563eb",
                "#ec4899",
                "#16a34a",
                "#f97316",
                "#111827",
              ].map((item) => (
                <button
                  key={item}
                  onClick={() => setColor(item)}
                  aria-label={`Change product color to ${item}`}
                  className={`h-10 w-10 rounded-full border-2 transition-transform hover:scale-110 ${
                    color === item
                      ? "border-white scale-110"
                      : "border-slate-600"
                  }`}
                  style={{ backgroundColor: item }}
                />
              ))}
            </div>
          </div>

          <button
            onClick={() => setColor("#7c3aed")}
            className="mt-6 rounded-full border border-slate-700 px-5 py-2 text-sm text-slate-300 transition hover:bg-slate-800"
          >
            Reset Color
          </button>
        </div>

        {/* 3D Scene */}
        <div className="mt-8 h-[450px] w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl lg:mt-0">
          <Canvas
            shadows
            camera={{ position: [0, 1, 7], fov: 45 }}
            dpr={[1, 1.5]}
          >
            <ambientLight intensity={1.2} />

            <directionalLight
              position={[5, 6, 5]}
              intensity={2}
              castShadow
            />

            <pointLight position={[-4, 2, 3]} intensity={1.5} />

            <Product color={color} />

            <OrbitControls
              enablePan={false}
              minDistance={4}
              maxDistance={9}
              enableDamping
            />

            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, -1.7, 0]}
              receiveShadow
            >
              <planeGeometry args={[10, 10]} />
              <shadowMaterial opacity={0.25} />
            </mesh>
          </Canvas>
        </div>
      </section>
    </main>
  );
}