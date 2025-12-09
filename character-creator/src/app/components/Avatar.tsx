import React, { useRef, Suspense, useEffect, useState } from 'react';
import { useGLTF, useAnimations, useTexture } from '@react-three/drei';
import { Model, useModelContext, defaultModel, ModelPaths } from '@/app/contexts/modelContext';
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

interface preloadDictionary{
  [key: string]: AvatarObject[];
  Head: AvatarObject[];
  Hair: AvatarObject[];
  Nose: AvatarObject[];
  Body: AvatarObject[];
  Eyes: AvatarObject[];
  Mouth: AvatarObject[];
}


export default function Avatar( { model, color } : AvatarProps) {
  const defaultParts : preloadDictionary = {Head: [{node: model.headNode, path: model.modelPaths.Head}],
                                      Hair: [{node: model.hairNode, path: model.modelPaths.Hair}],
                                      Nose: [{node: model.noseNode, path: model.modelPaths.Nose}],
                                      Body: [{node: model.bodyNode, path: model.modelPaths.Body}],
                                      Eyes: [{node: "L"+model.eyeNode, path: model.modelPaths.Eyes}, {node: "R"+model.eyeNode, path: "/models/allREye9.glb"}],
                                      Mouth: [{node: model.mouthNode, path: model.modelPaths.Mouth}]}
  const { category } = useCategoryContext();
  const { setModelPaths } = useModelContext();
  // const [bodyParts, setBodyParts] = useState<preloadDictionary>(defaultParts);

  const group = useRef<THREE.Group>(null)
  const { nodes, materials, animations } = useGLTF('/models/updatedArmature9.glb')
  const { actions } = useAnimations(animations, group)

  // Play Animation on loop
  useEffect(() =>{
    actions["look around"]?.play();
  }, [actions]);

  // Retrieve the bone references to modify position
  const modelSkeleton = (nodes.Plane as THREE.SkinnedMesh).skeleton;

  const catToPath : Record<string, AvatarObject[]> = {
    Head: [{node: model.headNode, path: "/models/allHead7.glb"}],
    Hair: [{node: model.hairNode, path: "/models/allHair17.glb"}],
    Nose: [{node: model.noseNode, path: "/models/allNose5.glb"}],
    Body: [{node: model.bodyNode, path: "/models/allBodies.glb"}],
    Eyes: [{node: "L"+model.eyeNode, path: "/models/allLEye5.glb"}, {node: "R"+model.eyeNode, path: "/models/allREye9.glb"}],
    Mouth: [{node: model.mouthNode, path: "/models/allMouth9.glb"}]
  }

  useEffect(() => {
    const preloadObjects = catToPath[category];
    if (preloadObjects){
      setModelPaths((prev : {Head: string; Hair: string; Body: string; Nose: string; Eyes: string; Mouth: string}) => ({
        ...prev,
        [category]: preloadObjects,
      }));
      preloadObjects.forEach((child) => {
        useGLTF.preload(child.path);
      })
    }
  },[model]);
  useGLTF.preload("/models/defaultModel.glb");
  // console.log(bodyParts);

  return (
    <group ref={group} dispose={null}>
      <group name="Scene">
        <group name="Mii_Armature">
          <primitive object={nodes.root} />
            <PoseSkeleton skeleton = {modelSkeleton}/>
            {Object.values(defaultParts).map((list : AvatarObject[]) => 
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
