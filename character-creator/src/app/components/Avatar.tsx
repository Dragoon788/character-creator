import React, { useRef, Suspense, useEffect, useMemo } from 'react';
import { useGLTF, useAnimations, useTexture } from '@react-three/drei';
import { Model, useModelContext, defaultModel } from '@/app/contexts/modelContext';
import { Color } from '@/app/contexts/colorContext';
import * as THREE from 'three';
import { BodyPart } from './Asset';
import PoseSkeleton from './poseSkeleton';

interface AvatarProps {
  model: Model;
  color: Color;
}

export default function Avatar( { model, color } : AvatarProps) {
  const group = useRef<THREE.Group>(null)
  const { nodes, materials, animations } = useGLTF('/models/updatedArmature9.glb')
  const { actions } = useAnimations(animations, group)

  // Play Animation on loop
  useEffect(() =>{
    actions["look around"]?.play();
  }, [actions]);

  // Retrieve the bone references to modify position
  const modelSkeleton = (nodes.Plane as THREE.SkinnedMesh).skeleton;

  interface AvatarObject {
    node: string;
    path: string;
  }

  const bodyParts : AvatarObject[] = [{node: model.headNode, path: "/models/allHead7.glb"},
                                      {node: model.hairNode, path: "/models/allHair17.glb"},
                                      {node: model.noseNode, path: "/models/allNose5.glb"},
                                      {node: model.bodyNode, path: "/models/allBodies.glb"},
                                      {node: "L"+model.eyeNode, path: "/models/allLEye5.glb"},
                                      {node: "R"+model.eyeNode, path: "/models/allREye9.glb"},
                                      {node: model.mouthNode, path: "/models/allMouth9.glb"},
  ]

  return (
    <group ref={group} dispose={null}>
      <group name="Scene">
        <group name="Mii_Armature">
          <primitive object={nodes.root} />
            <PoseSkeleton skeleton = {modelSkeleton}/>
            {bodyParts.map((childPart) => 
            <Suspense key={childPart.node}>
              <BodyPart 
                path ={childPart.path}
                skeleton={modelSkeleton}
                nodeName={childPart.node}
                color={color}  
              />
            </Suspense>
            )}
            
        </group>
      </group>
    </group>
  )
}
