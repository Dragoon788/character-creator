'use client';
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Character from "./characterModel";

export default function ThreeScene() {  
    return (
      <div className="flex items-center justify-start w-[450px] h-[450px] rounded-2xl bg-gradient-to-t from-violet-300 to-violet-100">
        <Canvas camera= {{position: [0, 1.4, 1]}}>
          {/* Camera Controls */}
          <OrbitControls target={[0, 1.4, 0]} maxPolarAngle={-1.5} minPolarAngle={1.5} minAzimuthAngle={-0.5} maxAzimuthAngle={0.5}/>
          {/* Lighting */}
          <ambientLight />
          <directionalLight position={[10, 10, 5]} />
          <Character />
        </Canvas>
      </div>

    );
}
