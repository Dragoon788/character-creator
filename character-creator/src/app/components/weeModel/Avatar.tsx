import React, { useRef, Suspense, useEffect, useState } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { Model } from '@/app/contexts/modelContext';
import { useCategoryContext } from '@/app/contexts/categoryContext';
import { Color } from '@/app/contexts/colorContext';
import * as THREE from 'three';
import { BodyPart } from './Asset';
import PoseSkeleton from './poseSkeleton';

interface AvatarProps {
  model: Model;
  color: Color;
}

interface AvatarObject {
  node: string, path: string
}

interface ModelParts{
  [key: string]: AvatarObject[];
  Head: AvatarObject[];
  Hair: AvatarObject[];
  Nose: AvatarObject[];
  Body: AvatarObject[];
  Eyes: AvatarObject[];
  Mouth: AvatarObject[];
}

// Helper component for organizing all the model code for displaying in Three.js
// 

export default function Avatar( { model, color } : AvatarProps) {
  const { category } = useCategoryContext();

  // // 
  // I chose to store the current body part paths in a dictionary for each body part
  
  // Dictionary representing default paths
  const defaultParts : ModelParts = {Head: [{node: model.headNode, path: "/models/userModels/defaultModel.glb"}],
                                      Hair: [{node: model.hairNode, path: "/models/userModels/defaultModel.glb"}],
                                      Nose: [{node: model.noseNode, path: "/models/userModels/defaultModel.glb"}],
                                      Body: [{node: model.bodyNode, path: "/models/userModels/defaultModel.glb"}],
                                      Eyes: [{node: "L"+model.eyeNode, path: "/models/userModels/defaultModel.glb"}, {node: "R"+model.eyeNode, path: "/models/userModels/defaultModel.glb"}],
                                      Mouth: [{node: model.mouthNode, path: "/models/userModels/defaultModel.glb"}]}

  // Model Part state that updates on category selection
  const [bodyParts, setBodyParts] = useState<ModelParts>(defaultParts);

  // Record for quickly identifying the proper path to the model with all the assets for each category
  const catToPath : Record<string, AvatarObject[]> = {
    Head: [{node: model.headNode, path: "/models/userModels/allHead.glb"}],
    Hair: [{node: model.hairNode, path: "/models/userModels/allHair.glb"}],
    Nose: [{node: model.noseNode, path: "/models/userModels/allNose.glb"}],
    Body: [{node: model.bodyNode, path: "/models/userModels/allBodies.glb"}],
    Eyes: [{node: "L"+model.eyeNode, path: "/models/userModels/allLEye.glb"}, {node: "R"+model.eyeNode, path: "/models/userModels/allREye.glb"}],
    Mouth: [{node: model.mouthNode, path: "/models/userModels/allMouth.glb"}]
  }

  // Preloading each path once a user makes an update to the model, changes path when our category context updates
  useEffect(() => {
    const preloadObjects = catToPath[category];
    if (preloadObjects){
      setBodyParts((prev) => ({
        ...prev,
        [category]: preloadObjects,
      }));
      preloadObjects.forEach((child) => {
        useGLTF.preload(child.path);
      })
    }
  },[model]);

  // END
  // //

  // Retrieving shared Armature and animations from armature mesh
  // 
  const group = useRef<THREE.Group>(null)
  const { nodes, animations } = useGLTF('/models/userModels/updatedArmature.glb')
  const { actions } = useAnimations(animations, group)
  // Play Animation on loop
  useEffect(() =>{
    actions["look around"]?.play();
  }, [actions]);

  // Retrieve the bone references to modify position
  const modelSkeleton = (nodes.Plane as THREE.SkinnedMesh).skeleton;
  // 
  // //

  return (
    <group ref={group} dispose={null}>
      <group name="Scene">
        <group name="Mii_Armature">
          <primitive object={nodes.root} />
            {/* Headless component for properly positioning bones */}
            <PoseSkeleton skeleton = {modelSkeleton}/>
            {/* Maps the bodyparts state to the proper node for each body part */}
            {Object.values(bodyParts).map((list : AvatarObject[]) => 
              list.map((childPart) => 
                <Suspense key={`${childPart.node}-${childPart.path}`}>
                  <BodyPart 
                    path ={childPart.path}
                    skeleton={modelSkeleton}
                    nodeName={childPart.node}
                    color={color}
                  />
                </Suspense>)
            )}
        </group>
      </group>
    </group>
  )
}
useGLTF.preload("/models/userModels/defaultModel.glb");
