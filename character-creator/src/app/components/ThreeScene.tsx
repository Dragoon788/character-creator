'use client';
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Character from "./Character";

export default function ThreeScene() {
    return (
      <Canvas camera={{
        position: [3,3,3]
      }}>
        {/* Camera Controls */}
        <OrbitControls/>
        {/* Lighting */}
        <ambientLight />
        <directionalLight position={[10, 10, 5]} />
        <Character />
        {/* A cube */}

        {/* <mesh>
          <boxGeometry args={[0.5,0.5,0.5]} />
          <meshNormalMaterial/>
        </mesh> */}

      </Canvas>
    );
}
