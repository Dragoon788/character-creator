import { useGLTF } from '@react-three/drei'
import { useMemo, useEffect } from 'react'
import { Skeleton, BufferGeometry, Material, Mesh, MeshStandardMaterial, MeshBasicMaterial } from 'three'

import {Color} from '@/app/contexts/colorContext';
import Head from 'next/head';

interface BodyPartProps {
  path: string
  skeleton: Skeleton
  nodeName: string
  color: Color
}

interface Item {
  geometry: BufferGeometry
  material: Material | Material[]
  isSkinned: boolean
}

export const BodyPart = ({ path, skeleton, nodeName, color }: BodyPartProps) => {
  const { scene } = useGLTF('https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/duck/model.gltf')


  useEffect( () => {
    scene.traverse( (child) => {
      if ((child as Mesh).isMesh){
        const mesh = child as Mesh;
        if (mesh.name.includes("Head")){
          (mesh.material as MeshBasicMaterial).color.set(color.headColor);
        };
        if (mesh.name.includes("Hair")){
          (mesh.material as MeshBasicMaterial).color.set(color.hairColor);
        }
        if (mesh.name.includes("Nose")){
          (mesh.material as MeshBasicMaterial).color.set(color.headColor);
        };
        if (mesh.name.includes("Upper")){
          (mesh.material as MeshBasicMaterial).color.set(color.shirtColor)
        }
        if (mesh.name.includes("Lower")){
          (mesh.material as MeshBasicMaterial).color.set(color.pantColor)
        }
      }
    })
  }, [color]);

  const attachedItems = useMemo(() => {
    const items: Item[] = []
    scene.traverseVisible((child) => {
      if ((child as Mesh).isMesh && child.name == nodeName || child.name == nodeName+"_Mesh" || child.name == "maleLower" || child.name == "maleUpper") {
        const mesh = child as Mesh
        const isSkinned = !!(
          mesh.geometry.attributes.skinIndex &&
          mesh.geometry.attributes.skinWeight
        )
        items.push({
          geometry: mesh.geometry,
          material: mesh.material,
          isSkinned,
        })
      }
    })
    return items
  }, [scene])

  return (
    <>
      {attachedItems.map((item, index) =>
        item.isSkinned ? (
          <skinnedMesh
            key={index}
            geometry={item.geometry}
            material={item.material}
            skeleton={skeleton}
            castShadow
            receiveShadow
          />
        ) : (
          <mesh
            key={index}
            geometry={item.geometry}
            material={item.material}
            castShadow
            receiveShadow
          />
        )
      )}
    </>
  )
}