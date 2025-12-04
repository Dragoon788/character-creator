import React, { useRef, Suspense, useEffect } from 'react';
import { useGLTF, useAnimations, useTexture } from '@react-three/drei';
import { Model } from '@/app/contexts/modelContext';
import { Color } from '@/app/contexts/colorContext';
import * as THREE from 'three';
import { BodyPart } from './Asset';

import FacePlate from './facePlate'

interface AvatarProps {
  model: Model;
  color: Color;
}


export default function Avatar( { model, color } : AvatarProps) {
  const group = useRef<THREE.Group>(null)
  const { nodes, materials, animations } = useGLTF('/models/maleBody.glb')
  console.log(animations);
  const { actions } = useAnimations(animations, group)
  // const noseBone = nodes.Nose as THREE.Bone


  useEffect(() =>{
    actions["look around"]?.play();
  }, [actions])
  return (
    <group ref={group} dispose={null}>
      <group name="Scene">
        <group name="Mii_Armature">
          <primitive object={nodes.root} />
            <Suspense key ={model.headNode}>
              <BodyPart
                  path={'/models/TestModel3.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={model.headNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={model.hairNode}>
              <BodyPart
                  path={'/models/allHair6.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={model.hairNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={model.noseNode}>
              <BodyPart
                  path={'/models/allNose4.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={model.noseNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={model.bodyNode}>
              <BodyPart
                  path={'/models/maleBody.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={model.bodyNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={"eyeL000"}>
              <BodyPart
                  path={'/models/allLEye4.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={"eyeL000"}
                  color={color}
              />
            </Suspense>
            <Suspense key ={"eyeR000"}>
              <BodyPart
                  path={'/models/allREye2.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={"eyeR000"}
                  color={color}
              />
            </Suspense>
          <Suspense key ={"mouth000"}>
              <BodyPart
                  path={'/models/allMouth2.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={"mouth000"}
                  color={color}
              />
            </Suspense>
            {/* <Suspense>
              <FacePlate skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton} model={model}/>
            </Suspense> */}
            {/* {assetList.map((asset) => 

                )} */}
          {/* {Object.keys(assetList).map(
            (key)=>
              assetList[key] && (
                <Suspense key={key}>
                  <BodyPart path={'/models/'+currAssets[key]+'.glb'} skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}/>
                </Suspense>
              )
          )} */}
        </group>
      </group>
    </group>
  )
}

// useGLTF.preload('/models/maleBody.glb');
// useGLTF.preload('/models/allMouth2.glb');
// useGLTF.preload('/models/allREye2.glb');
// useGLTF.preload('/models/allLEye4.glb');
// useGLTF.preload('/models/allNose4.glb');
// useGLTF.preload('/models/allHair6.glb');

