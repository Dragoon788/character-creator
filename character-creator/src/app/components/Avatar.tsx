import React, { useRef, Suspense, useEffect } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import { useModelContext } from '@/app/contexts/modelContext';
import * as THREE from 'three';
import { BodyPart } from './Asset';

interface AvatarProps {
  // nodeName?: string | null;
  // offset?: [number, number] | null;
}

export default function Avatar( {} : AvatarProps) {
  const group = useRef<THREE.Group>(null)
  const {headNode, hairNode, noseNode} = useModelContext();
  const { nodes, materials, animations } = useGLTF('/models/armature.glb')
  const { actions } = useAnimations(animations, group)

  useEffect(() =>{
    actions["weeIdle"]?.play();
  }, [actions])
  return (
    <group ref={group} dispose={null}>
      <group name="Scene">
        <group name="miiBodies">
          <primitive object={nodes.all_root} />
            <Suspense key ={headNode}>
              <BodyPart
                  nodeName={headNode}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
              />
            </Suspense>
            {/* <Suspense key ={hairNode}>
              <BodyPart
                  nodeName={hairNode}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
              />
            </Suspense> */}
            {/* <Suspense key ={noseNode}>
              <BodyPart
                  nodeName={noseNode}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
              />
            </Suspense> */}
            {/* <Suspense key ={"maleBody"}>
              <BodyPart
                  nodeName={"maleBody"}
                  skeleton={(nodes.Plane as THREE.SkinnedMesh).skeleton}
              />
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

useGLTF.preload('/models/armature.glb')
