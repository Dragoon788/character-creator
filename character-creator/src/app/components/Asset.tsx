import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'
import { Skeleton, BufferGeometry, Material, Mesh } from 'three'

interface BodyPartProps {
  nodeName: string
  skeleton: Skeleton
}

interface Item {
  geometry: BufferGeometry
  material: Material | Material[]
  isSkinned: boolean
}

export const BodyPart = ({ nodeName, skeleton }: BodyPartProps) => {
  const { scene } = useGLTF('/models/' + nodeName + '.glb')

  const attachedItems = useMemo(() => {
    const items: Item[] = []
    scene.traverseVisible((child) => {
      if ((child as Mesh).isMesh) {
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
