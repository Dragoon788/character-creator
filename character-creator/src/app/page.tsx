'use client';
// import { createRoot } from 'react-dom/client'
// import React, { useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
// import './styles.css'


export default function Home() {
  return (
    <div className="h-screen w-screen">
      <Canvas camera={{
        position: [3,3,3]
      }}>
        <OrbitControls/>
        <mesh>
          <boxGeometry args={[0.5,0.5,0.5]} />
          <meshNormalMaterial/>
        </mesh>

      </Canvas>
    </ div>
  );
}
