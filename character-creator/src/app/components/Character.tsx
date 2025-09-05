import { useGLTF, useTexture } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";


export default function Character(){
    const { nodes : bodyNodes, materials : bodyMaterials, scene : bodyScene} = useGLTF("/models/femaleBody.glb/");
    const { nodes: headNodes, materials: headMaterials, scene : headScene} = useGLTF("/models/Heads.glb");
    const { nodes: hairNodes, materials: hairMaterials, scene : hairScene} = useGLTF("/models/Hair.glb");

    // const shadowMap = useTexture("/textures/shadow.png");
    // const envMap = useTexture("/textures/env0.png");
    // const textures = useTexture({
    //     map: "/textures/env0.png",
    //     normalMap: "/textures/env1.png",
    //     aoMap: "/textures/shadow.png",
    // });

    // (nodes.polygon0 as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color: "peachpuff"});
    // Body Polygons
    (bodyNodes.polygon1 as THREE.SkinnedMesh).material = new THREE.MeshStandardMaterial({ color: "hotpink"});
    (bodyNodes.polygon2 as THREE.SkinnedMesh).material = new THREE.MeshStandardMaterial({ color: "skyblue"});

    // Head Polygons (each node represents a different head that can be used)
    (headNodes.Node1 as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color : "peachpuff"});

    // Hair Polygons ()
    (hairNodes.Mesh_0005rip042_Mesh_0005rip_mesh0000052 as THREE.Mesh).material = new THREE.MeshStandardMaterial({
        color: "yellow",
        side: THREE.DoubleSide,
    });
    // (hairNodes.Mesh_0005rip019_Mesh_0005rip_mesh0000028 as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color : "yellow"});

    useEffect(() => {
        console.log("nodes:", hairNodes);
        console.log("materials:", hairMaterials);
        console.log("scene:", hairScene);
    }, [hairNodes, hairMaterials, hairScene]);
    return (
        <group>
            {/* <primitive object={nodes.polygon0} /> */}
            <primitive object={bodyNodes.polygon1} />
            <primitive object={bodyNodes.polygon2} />
            <group scale={0.009} position={[0, 1.4, 0]}>
                <primitive object={headNodes.Node1} />
            </group>
            <group position={[0, 1.1, -0.01]} rotation={[0,1.5708,0]}>
                <primitive object={hairNodes.Mesh_0005rip042_Mesh_0005rip_mesh0000052} />
            </group>
        </group>
    );
}