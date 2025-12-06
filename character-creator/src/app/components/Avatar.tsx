import React, { useRef, Suspense, useEffect } from 'react';
import { useGLTF, useAnimations, useTexture } from '@react-three/drei';
import { Model, useModelContext } from '@/app/contexts/modelContext';
import { Color } from '@/app/contexts/colorContext';
import * as THREE from 'three';
import { BodyPart } from './Asset';

interface AvatarProps {
  model: Model;
  color: Color;
}

export default function Avatar( { model, color } : AvatarProps) {
  const {eyePosition, mouthPosition, nosePosition} = useModelContext();
  const group = useRef<THREE.Group>(null)
  const { nodes, materials, animations } = useGLTF('/models/updatedArmature7.glb')
  const { actions } = useAnimations(animations, group)

  useEffect(() =>{
    actions["look around"]?.play();
  }, [actions]);

  const modelSkeleton = (nodes.Plane as THREE.SkinnedMesh).skeleton;

  // useEffect(() => {
  //   const eyeL = modelSkeleton.getBoneByName("eyeL");
  //   const eyeR = modelSkeleton.getBoneByName("eyeR");
  //   const mouth = modelSkeleton.getBoneByName("mouth");
  //   const nose = modelSkeleton.getBoneByName("nose");

  //   if (eyeL){
  //     eyeL.position.x = eyePosition.x;
  //     eyeL.position.y = eyePosition.y;
  //   }
  //   if (eyeR){
  //     eyeR.position.x = -eyePosition.x;
  //     eyeR.position.y = eyePosition.y;
  //   }
  //   if (mouth){
  //     // console.log(mouth.position.x);
  //     // mouth.position.x = mouthPosition.x;
  //     mouth.position.y = mouthPosition.y;
  //   }
  //   if (nose){
  //     // nose.position.x = nosePosition.x;
  //     nose.position.y = nosePosition.y;
  //   }
  // }, [eyePosition, mouthPosition, nosePosition]);

  return (
    <group ref={group} dispose={null}>
      <group name="Scene">
        <group name="Mii_Armature">
          <primitive object={nodes.root} />
            <Suspense key ={model.headNode}>
              <BodyPart
                  path={'/models/allHead7.glb'}
                  skeleton={modelSkeleton}
                  nodeName={model.headNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={model.hairNode}>
              <BodyPart
                  path={'/models/allHair7.glb'}
                  skeleton={modelSkeleton}
                  nodeName={model.hairNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={model.noseNode}>
              <BodyPart
                  path={'/models/allNose5.glb'}
                  skeleton={modelSkeleton}
                  nodeName={model.noseNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={model.bodyNode}>
              <BodyPart
                  path={'/models/allBodies.glb'}
                  skeleton={modelSkeleton}
                  nodeName={model.bodyNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={"L" + model.eyeNode}>
              <BodyPart
                  path={'/models/allLEye5.glb'}
                  skeleton={modelSkeleton}
                  nodeName={"L" + model.eyeNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={"R" + model.eyeNode}>
              <BodyPart
                  path={'/models/allREye3.glb'}
                  skeleton={modelSkeleton}
                  nodeName={"R" + model.eyeNode}
                  color={color}
              />
            </Suspense>
          <Suspense key ={model.mouthNode}>
              <BodyPart
                  path={'/models/allMouth9.glb'}
                  skeleton={modelSkeleton}
                  nodeName={model.mouthNode}
                  color={color}
              />
            </Suspense>
        </group>
      </group>
    </group>
  )
}
