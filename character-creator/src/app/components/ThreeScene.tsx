'use client';
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, useEffect } from "react";

import Character from "./characterModel";
import Avatar from "./Avatar"

import {Model, useModelContext} from '@/app/contexts/modelContext';
import {useColorContext} from '@/app/contexts/colorContext';

export default function ThreeScene() {  
  const { headNode, hairNode, bodyNode, noseNode, eyeOffset, mouthOffset, eyePosition, mouthPosition, nosePosition, currAssets } = useModelContext();
  const { color } = useColorContext();
  const currModel : Model ={
    headNode,
    hairNode,
    bodyNode,
    noseNode,
    eyeOffset,
    mouthOffset,
    eyePosition,
    mouthPosition,
    nosePosition
  }


  
  return (
    <div className="flex items-center justify-start w-full h-full">
      <Canvas camera= {{position: [0, 1.4, 1]}} >
        
        {/* Camera Controls */}
        <OrbitControls target={[0, 1.5, 0]} maxPolarAngle={1.5} minPolarAngle={1.5}/>
        
        {/* Lighting */}
        <ambientLight />
        <directionalLight position= {[0, 1, 2]} target-position={[0, 1.3, 0]} />

        {/* Our character model that we are rendering */}
        {/* <Character model={currModel} color={color}/> */}
        <Avatar/>
      </Canvas>
    </div>

  );
}
