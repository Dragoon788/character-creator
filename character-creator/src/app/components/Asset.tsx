import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import { Skeleton, BufferGeometry, Material, Mesh, BufferAttribute, SkinnedMesh, Matrix4 } from 'three'

interface BodyPartProps {
  nodeName: string
  skeleton: Skeleton
}

interface Item {
  geometry: BufferGeometry
  material: Material | Material[]
}

export const BodyPart = ({ nodeName, skeleton }: BodyPartProps) => {
  const { scene } = useGLTF('/models/' + nodeName + '.glb')

  const attachedItems = useMemo(() => {
    const items: Item[] = []
    scene.traverse((child) => {
      if ((child as Mesh).isMesh) {
        const mesh = child as Mesh
        items.push({
          geometry: mesh.geometry,
          material: mesh.material,
        })
      }
    })
    console.log(items);
    return items
  }, [scene])

  return (
    <>
      {attachedItems.map((item, index) =>
          <skinnedMesh
            key={index}
            geometry={item.geometry}
            material={item.material}
            skeleton={skeleton}
            bindMatrix = {new Matrix4()}
            bindMatrixInverse = {new Matrix4()}
            castShadow
            receiveShadow
          />
      )}
    </>
  )
}
