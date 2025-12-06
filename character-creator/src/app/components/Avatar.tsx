import React, { useRef, Suspense, useEffect, useMemo } from 'react';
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
  const { nodes, materials, animations } = useGLTF('/models/updatedArmature8.glb')
  const { actions } = useAnimations(animations, group)

  // Play Animation on loop
  useEffect(() =>{
    actions["look around"]?.play();
  }, [actions]);

  // Retrieve the bone references to modify position
  const modelSkeleton = (nodes.Plane as THREE.SkinnedMesh).skeleton;
  const bones = useMemo(() => {
    return {
      eyeL: modelSkeleton.getBoneByName("eyeL"),
      eyeR: modelSkeleton.getBoneByName("eyeR"),
      mouth: modelSkeleton.getBoneByName("mouth"),
      nose: modelSkeleton.getBoneByName("nose")
    }
  }, [modelSkeleton]);

  // Handle Position changes for eyes, mouth, and nose
  useEffect(() => {
    if (bones.eyeL){
      bones.eyeL.position.x = eyePosition.x;
      bones.eyeL.position.y = eyePosition.y;
    }
    if (bones.eyeR){
      bones.eyeR.position.x = -(eyePosition.x);
      bones.eyeR.position.y = eyePosition.y;
      console.log(bones.eyeR.position);
    }
  }, [eyePosition]);
  useEffect(() => {
    if (bones.mouth){
      bones.mouth.position.y = mouthPosition.y;
    }
  }, [mouthPosition]);
  useEffect(() => {
    if (bones.nose){
      bones.nose.position.y = nosePosition.y;
    }
  }, [nosePosition]);
  // //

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
                  path={'/models/allREye9.glb'}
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
