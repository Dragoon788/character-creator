'use client';
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Backdrop, SoftShadows } from "@react-three/drei";
import { useRef, useEffect } from "react";

import Character from "./characterModel";
import Avatar from "./Avatar";

import {Model, useModelContext} from '@/app/contexts/modelContext';
import {useColorContext} from '@/app/contexts/colorContext';

export default function ThreeScene() {  
  const { headNode, hairNode, bodyNode, noseNode, eyeNode, mouthNode, eyePosition, mouthPosition, nosePosition, hairPosition, currAssets } = useModelContext();
  const { color } = useColorContext();
  const currModel : Model ={
    headNode,
    hairNode,
    bodyNode,
    noseNode,
    eyeNode,
    mouthNode,
    eyePosition,
    mouthPosition,
    nosePosition,
    hairPosition,
  }
  
  return (
    <div className="flex items-center justify-start w-full h-full">
      <Canvas camera= {{position: [0, 0, 2], fov: 45}} >
        
        {/* Camera Controls */}
        <OrbitControls target={[0, 1, 0]} maxPolarAngle={1.5} minPolarAngle={1.5}/>
        <fog attach="fog" args={["#555", 15, 25]}/>

        {/* Lighting */}
        {/* <Environment preset = "sunset" environmentIntensity={0.3} /> */}


        <SoftShadows size={52} samples={16} />
        {/* Key Light */}
        <directionalLight
          position={[2, 5, 5]}
          intensity={2}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0001}
        />
        <ambientLight />

        {/* Our character model that we are rendering */}
        {/* <Character model={currModel} color={color}/> */}
        <Avatar model={currModel} color={color}/>
      </Canvas>
    </div>

  );
}
