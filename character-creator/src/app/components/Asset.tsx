import { useGLTF } from '@react-three/drei'
import { useMemo, useEffect } from 'react'
import { Skeleton, BufferGeometry, Material, Mesh, MeshStandardMaterial, MeshBasicMaterial, Group } from 'three'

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
  const { scene } = useGLTF(path)


  useEffect( () => {
    scene.traverse( (child) => {
      if ((child as Mesh).isMesh){
        const mesh = child as Mesh;
        if (mesh.name.includes("head")){
          (mesh.material as MeshBasicMaterial).color.set(color.headColor);
        };
        if (mesh.name.includes("hair")){
          (mesh.material as MeshBasicMaterial).color.set(color.hairColor);
        }
        if (mesh.name.includes("nose")){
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

    // Helper function to avoid code duplication
  const extractMeshData = (mesh: Mesh, items: any[]) => {
    const isSkinned = !!(
      mesh.geometry.attributes.skinIndex && 
      mesh.geometry.attributes.skinWeight
    );

    items.push({
      geometry: mesh.geometry,
      material: mesh.material,
      isSkinned,
    });
  }

  const attachedItems = useMemo(() => {
    const items: Item[] = []
    scene.traverse((child) => {
      // 1. Check if this is the object we are looking for (Group OR Mesh)
      if (child.name === nodeName) {
        
        // CASE A: The object itself is a Mesh (Simple case)
        if ((child as Mesh).isMesh) {
          const mesh = child as Mesh;
          extractMeshData(mesh, items);
        }

        // CASE B: The object is a Group (The "Nose000" case)
        // We must manually loop the children because the children 
        // likely have different names (e.g. "Plane013") and won't be caught by the main if()
        if ((child as Group).isGroup) {
          // FIX: Use .forEach, not .traverse
          child.children.forEach((innerChild) => {
            // FIX: Check if the CHILD is a mesh, not the parent
            if ((innerChild as Mesh).isMesh) {
              const mesh = innerChild as Mesh;
              extractMeshData(mesh, items);
            }
          });
        }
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