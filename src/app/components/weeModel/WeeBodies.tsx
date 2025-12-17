// import React from 'react'
// import { useGraph } from '@react-three/fiber'
// import { useGLTF, useAnimations } from '@react-three/drei'
// import { SkeletonUtils } from 'three-stdlib'



// export default function WeeBodies() {
//   const group = React.useRef()
//   const { scene, animations } = useGLTF('./models/weeBodies.glb')
//   const clone = React.useMemo(() => SkeletonUtils.clone(scene), [scene])
//   const { nodes, materials } = useGraph(clone)
//   const { actions } = useAnimations(animations, group)
//   return (
//     <group ref={group} {...props} dispose={null}>
//       <group name="Scene">
//         <group name="miiBodies" rotation={[Math.PI / 2, 0, 0]}>
//           <primitive object={nodes.all_root} />
//           <skinnedMesh name="femLower" geometry={nodes.femLower.geometry} material={materials['pants.002']} skeleton={nodes.femLower.skeleton} />
//           <skinnedMesh name="femUpper" geometry={nodes.femUpper.geometry} material={materials['outer.002']} skeleton={nodes.femUpper.skeleton} />
//           <skinnedMesh name="maleLower" geometry={nodes.maleLower.geometry} material={materials.pants} skeleton={nodes.maleLower.skeleton} />
//           <skinnedMesh name="maleUpper" geometry={nodes.maleUpper.geometry} material={materials.outer} skeleton={nodes.maleUpper.skeleton} />
//         </group>
//       </group>
//     </group>
//   )
// }

// useGLTF.preload('./models/weeBodies.glb')
