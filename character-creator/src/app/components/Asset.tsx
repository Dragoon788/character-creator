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
  const { nodes, scene } = useGLTF(path)


  // useEffect( () => {
  //   scene.traverse( (child) => {
  //     if ((child as Mesh).isMesh){
  //       const mesh = child as Mesh;
  //       if (mesh.name.includes("head")){
  //         (mesh.material as MeshBasicMaterial).color.set(color.headColor);
  //       };
  //       if (mesh.name.includes("hair")){
  //         (mesh.material as MeshBasicMaterial).color.set(color.hairColor);
  //       }
  //       if (mesh.name.includes("nose")){
  //         (mesh.material as MeshBasicMaterial).color.set(color.headColor);
  //       };
  //       if (mesh.name.includes("Upper")){
  //         (mesh.material as MeshBasicMaterial).color.set(color.shirtColor)
  //       }
  //       if (mesh.name.includes("Lower")){
  //         (mesh.material as MeshBasicMaterial).color.set(color.pantColor)
  //       }
  //     }
  //   })
  // }, [color]);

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

  const targetNodes = useMemo(() => {
    const meshes: Mesh[] = []
    const targetNode = nodes[nodeName];

    if (!targetNode) return [];

    if ((targetNode as Mesh).isMesh){
      const mesh = targetNode as Mesh;
      meshes.push(mesh);
    }
    else if ((targetNode as Group).isGroup){
      targetNode.children.forEach((innerChild) => {
        if ((innerChild as Mesh).isMesh){
          const mesh = innerChild as Mesh;
          meshes.push(mesh);
        }
      })
    }
    return meshes;

  }, [scene]);

  const getMaterialColor = (material: Material | Material[], palette: Color) => {
    // Handle edge case: Sometimes a mesh has an array of materials
    const mat = Array.isArray(material) ? material[0] : material;
    
    // Clean the name (Blender sometimes adds suffix like "Mii Skin.001")
    const matName = mat.name.replace(/\.[0-9]+$/, ''); 

    switch (matName) {
      case 'mii skin': return palette.headColor; // or palette.skinColor
      case 'mii hair': return palette.hairColor;
      case 'mii shirt': return palette.shirtColor;
      case 'mii pants': return palette.pantColor;
      default: return null; // Return null if we shouldn't override the color
    }
  }

  return (
    <>
      {targetNodes.map((mesh, index) =>{
        const isSkinned = !!(mesh.geometry.attributes.skinIndex && mesh.geometry.attributes.skinWeight);
        const overrideColor = getMaterialColor(mesh.material, color);

        return isSkinned ? (
          <skinnedMesh
            key={index}
            geometry={mesh.geometry}
            material={mesh.material}
            skeleton={skeleton}
            castShadow
            receiveShadow
            material-color={overrideColor}
          />
        ) : (
          <mesh
            key={index}
            geometry={mesh.geometry}
            material={mesh.material}
            castShadow
            receiveShadow
            material-color={overrideColor}
          />
        )
      }
      )}
    </>
  )
}