import { useGLTF, useTexture } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";


export default function Character(){
    const { nodes : bodyNodes, materials : bodyMaterials, scene : bodyScene} = useGLTF("/models/weeFemaleBody.glb");
    const { nodes: headNodes, materials: headMaterials, scene : headScene} = useGLTF("/models/weeHeads.glb");
    const { nodes: hairNodes, materials: hairMaterials, scene : hairScene} = useGLTF("/models/weeHair.glb");
    const { nodes: noseNodes, materials: noseMaterials, scene : noseScene } = useGLTF("/models/weeNoses.glb");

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

    const noseTexture = useTexture ("/textures/nose1.png");

    // Eye Textures:

    // (nodes.polygon0 as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color: "peachpuff"});
    // Body Polygons
    (bodyNodes.femLower as THREE.SkinnedMesh).material = new THREE.MeshStandardMaterial({ color: "hotpink"});
    (bodyNodes.femUpper as THREE.SkinnedMesh).material = new THREE.MeshStandardMaterial({ color: "skyblue"});

    // Head Polygons (each node represents a different head that can be used)
    (headNodes.Head3 as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color : "peachpuff"});

    // Hair Polygons ()
    (hairNodes.Hair1 as THREE.Mesh).material = new THREE.MeshStandardMaterial({
        color: "yellow",
        // side: THREE.DoubleSide,
    });

    // Nose Polygons ()
    // (noseNodes.Nose2_Mesh as THREE.Mesh).material = new THREE.MeshBasicMaterial({ color: "peachpuff"});
    // (hairNodes.Mesh_0005rip019_Mesh_0005rip_mesh0000028 as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color : "yellow"});

    // useEffect(() => {
    //     console.log("nodes:", noseNodes);
    //     console.log("materials:", noseMaterials);
    //     console.log("scene:", noseScene);
    // }, [noseNodes, noseMaterials, noseScene]);

    useEffect(() =>{
        console.log("Nodes: ", noseNodes);
    });
    return (
        <group>
            {/* <primitive object={nodes.polygon0} /> */}
            <primitive object={bodyNodes.femLower} />
            <primitive object={bodyNodes.femUpper} />
            <group>
                <primitive object={headNodes.Head3} />
            </group>
            <group>
                <primitive object={hairNodes.Hair1} />
            </group>
            <group position={[0, 1.5, 0.257]}>
                <mesh scale={[-1, 1, 1]} position={[-0.12, 0, 0]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={eyeTexture} transparent />
                </mesh>
                <mesh position={[0.12, 0, 0]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={eyeTexture} transparent />
                </mesh>
                <mesh position={[0, -0.15, 0]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={mouthTexture} transparent />
                </mesh>
                {/* <mesh position={[-0.05, -0.13, 0.015]}>
                    <planeGeometry args={[0.1, 0.1]} />
                    <meshBasicMaterial map={noseTexture} transparent color="black"/>
                </mesh>
                <mesh scale={[-1, 1, 1]} position={[0.05, -0.13, 0.015]}>
                    <planeGeometry args={[0.1, 0.1]} />
                    <meshBasicMaterial map={noseTexture} transparent color="black"/>
                </mesh> */}
            </group>
            <group>
                {/* <mesh geometry={(noseNodes.Nose1_Mesh_1 as THREE.Mesh).geometry}>
                    <meshBasicMaterial map={noseTexture} transparent />
                </mesh> */}

                <primitive object={noseNodes.Nose1_Mesh}>
                    <mesh geometry={(noseNodes.Nose1_Mesh_1 as THREE.Mesh).geometry}>
                        <meshBasicMaterial map={noseTexture} transparent color="black" />
                    </mesh>
                </primitive>

            </group>
        </group>
    );
}