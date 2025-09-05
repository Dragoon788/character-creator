import { useGLTF, useTexture } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";


export default function Character(){
    const { nodes : bodyNodes, materials : bodyMaterials, scene : bodyScene} = useGLTF("/models/femaleBody.glb/");
    const { nodes: headNodes, materials: headMaterials, scene : headScene} = useGLTF("/models/Heads.glb");
    const { nodes: hairNodes, materials: hairMaterials, scene : hairScene} = useGLTF("/models/Hair.glb");
    const { nodes: noseNodes, materials: noseMaterials, scene : noseScene } = useGLTF("/models/Standart.glb");

    // const shadowMap = useTexture("/textures/shadow.png");
    // const envMap = useTexture("/textures/env0.png");
    // const textures = useTexture({
    //     map: "/textures/env0.png",
    //     normalMap: "/textures/env1.png",
    //     aoMap: "/textures/shadow.png",
    // });
    const eyeTexture = useTexture("/textures/eyes.png");
    eyeTexture.repeat.set(1/3, 1/21);
    eyeTexture.offset.set(1/3, 1/21);
    const mouthTexture = useTexture("/textures/mouths.png");
    mouthTexture.repeat.set(1/3, 1/12);
    mouthTexture.offset.set(1/3, 9/12);

    const noseTexture = useTexture ("/textures/nose9.png");

    // Eye Textures:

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

    // Nose Polygons ()
    (noseNodes.Mesh_0004rip011_Mesh_0004rip_mesh0000012_1 as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color: "peachpuff"});
    // (hairNodes.Mesh_0005rip019_Mesh_0005rip_mesh0000028 as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color : "yellow"});

    useEffect(() => {
        console.log("nodes:", noseNodes);
        console.log("materials:", noseMaterials);
        console.log("scene:", noseScene);
    }, [noseNodes, noseMaterials, noseScene]);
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
            <group position={[0, 1.43, 0.255]}>
                <mesh scale={[-1, 1, 1]} position={[-0.12, 0, 0 ]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={eyeTexture} transparent />
                </mesh>
                <mesh position={[0.12, 0, 0]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={eyeTexture} transparent />
                </mesh>
                <mesh position={[0, -0.2, 0]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={mouthTexture} transparent />
                </mesh>
                <mesh position={[-0.05, -0.13, 0.015]}>
                    <planeGeometry args={[0.1, 0.1]} />
                    <meshBasicMaterial map={noseTexture} transparent color="black"/>
                </mesh>
                <mesh scale={[-1, 1, 1]} position={[0.05, -0.13, 0.015]}>
                    <planeGeometry args={[0.1, 0.1]} />
                    <meshBasicMaterial map={noseTexture} transparent color="black"/>
                </mesh>
            </group>
            <group position={[0, 1.1, 0]}>
                <primitive object={noseNodes.Mesh_0004rip011_Mesh_0004rip_mesh0000012_1} rotation={[0,1.5708,0]} />
                {/* <mesh position={[-0.05, 0.23, 0.3]}>
                    <planeGeometry args={[0.1, 0.2]} />
                    <meshBasicMaterial map={noseTexture} transparent />
                </mesh> */}
            </group>
        </group>
    );
}