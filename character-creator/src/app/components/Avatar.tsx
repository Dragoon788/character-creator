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
  const { nodes, materials, animations } = useGLTF('/models/updatedArmature2.glb')
  const { actions } = useAnimations(animations, group)
  const noseBone = nodes.Nose as THREE.Bone


  useEffect(() =>{
    actions["weeIdle"]?.play();
  }, [actions])
  return (
    <group ref={group} dispose={null}>
      <group name="Scene">
        <group name="miiBodies">
          <primitive object={nodes.all_root} />
            <Suspense key ={model.headNode}>
              <BodyPart
                  path={'/models/allHead.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={model.headNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={model.hairNode}>
              <BodyPart
                  path={'/models/allHair.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={model.hairNode}
                  color={color}
              />
            </Suspense>
            <Suspense key ={model.noseNode}>
              <BodyPart
                  path={'/models/allNose.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={model.noseNode}
                  color={color}
              />
            </Suspense>
            {/* <Suspense key ={model.bodyNode}>
              <BodyPart
                  path={'/models/Body/' + model.bodyNode + '.glb'}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
                  nodeName={model.bodyNode}
                  color={color}
              />
            </Suspense> */}
            <Suspense>
              <FacePlate skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton} model={model}/>
            </Suspense>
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

useGLTF.preload('/models/armature.glb')
