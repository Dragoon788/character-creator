import { useGLTF } from '@react-three/drei'
import { useMemo, useEffect, useState } from 'react'
import { Skeleton, Material, Mesh, Group } from 'three'

import {Color} from '@/app/contexts/colorContext';

interface BodyPartProps {
  path: string;
  skeleton: Skeleton;
  nodeName: string;
  color: Color;
}

export const BodyPart = ({ path, skeleton, nodeName, color }: BodyPartProps) => {
  const { nodes, scene } = useGLTF(path);
  // console.log(path);
  // console.log(nodes);
  // const [nodes, setNodes] = useState();
  // const [scene, setScene] = useState();
  // useEffect(()=> {
  //   const { nodes, scene } = useGLTF(path);
  //   setNodes(nodes);
  //   setScene(scene);
  // }, [path])
  // console.log(path);
  // Maybe preload the path when our category context is on our current body?

  // Retrieve Just the current Model nodes to display
  const targetNodes = useMemo(() => {
    const meshes: Mesh[] = []
    const targetNode = nodes[nodeName];

    if (!targetNode){
      console.error("Node Name not found in model");
      return [];
    }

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


  // Helper for getting the appropriate color for the respective BodyPart
  const getMaterialColor = (material: Material | Material[]) => {
    // Handle edge case: Sometimes a mesh has an array of materials
    const mat = Array.isArray(material) ? material[0] : material;
    
    // Clean the name (Blender sometimes adds suffix like "Mii Skin.001")
    const matName = mat.name.replace(/\.[0-9]+$/, ''); 

    switch (matName) {
      case 'mii skin': return color.headColor; // or palette.skinColor
      case 'mii hair': return color.hairColor;
      case 'mii shirt': return color.shirtColor;
      case 'mii pants': return color.pantColor;
      case 'mii special': return color.shirtColor;
      default: return null; // Return null if we shouldn't override the color
    }
  }

  return (
    <>
      {targetNodes.map((mesh, index) =>{
        const isSkinned = !!(mesh.geometry.attributes.skinIndex && mesh.geometry.attributes.skinWeight);
        const overrideColor = getMaterialColor(mesh.material);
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