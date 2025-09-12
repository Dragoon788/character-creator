import { useGLTF, useTexture } from "@react-three/drei";
import { useEffect } from "react";
import * as THREE from "three";
import { useModelContext } from '@/app/contexts/modelContext';
import { useColorContext } from '@/app/contexts/colorContext';


export default function Character(){
    const { nodes : bodyNodes, materials : bodyMaterials, scene : bodyScene} = useGLTF("/models/weeFemaleBody.glb");
    const { nodes: headNodes, materials: headMaterials, scene : headScene} = useGLTF("/models/weeHeads.glb");
    const { nodes: hairNodes, materials: hairMaterials, scene : hairScene} = useGLTF("/models/weeHair.glb");
    const { nodes: noseNodes, materials: noseMaterials, scene : noseScene } = useGLTF("/models/weeNoses.glb");

    const { headNode, hairNode, noseNode, eyeOffset, mouthOffset } = useModelContext();
    const { color } = useColorContext();

    // const shadowMap = useTexture("/textures/shadow.png");
    // const envMap = useTexture("/textures/env0.png");
    // const textures = useTexture({
    //     map: "/textures/env0.png",
    //     normalMap: "/textures/env1.png",
    //     aoMap: "/textures/shadow.png",
    // });
    const eyeTexture = useTexture("/textures/eyes.png");
    eyeTexture.repeat.set(1/3, 1/20);
    eyeTexture.offset.set(eyeOffset[0]/3, eyeOffset[1]/20);
    const mouthTexture = useTexture("/textures/mouths.png");
    mouthTexture.repeat.set(1/3, 1/12);
    mouthTexture.offset.set(mouthOffset[0]/3, mouthOffset[1]/12);

    const noseString = "/textures/" + noseNode + ".png";
    const noseName = noseNode + "_Mesh";
    const noseMesh = noseNode + "_Mesh_1";

    const noseTexture = useTexture (noseString);

    // console.log(noseName);
    // console.log("Nose2_Mesh")
    // console.log(noseMesh);
    // console.log("Nose2_Mesh_1");
    // console.log(noseNodes);
    // Nose2_Mesh_1

    // Eye Textures:

    // (nodes.polygon0 as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color: "peachpuff"});
    // Body Polygons
    (bodyNodes.femLower as THREE.SkinnedMesh).material = new THREE.MeshStandardMaterial({ color: color.shirtColor});
    (bodyNodes.femUpper as THREE.SkinnedMesh).material = new THREE.MeshStandardMaterial({ color: color.pantColor});

    // Head Polygons (each node represents a different head that can be used)
    (headNodes[headNode] as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color : color.headColor });

    // Hair Polygons ()
    (hairNodes[hairNode] as THREE.Mesh).material = new THREE.MeshStandardMaterial({
        color: color.hairColor,
    });

    // Nose Polygons ()
    // (noseNodes.Nose2_Mesh as THREE.Mesh).material = new THREE.MeshBasicMaterial({ color: "peachpuff"});
    // (hairNodes.Mesh_0005rip019_Mesh_0005rip_mesh0000028 as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color : "yellow"});

    // useEffect(() => {
    //     console.log("nodes:", noseNodes);
    //     console.log("materials:", noseMaterials);
    //     console.log("scene:", noseScene);
    // }, [noseNodes, noseMaterials, noseScene]);

    // useEffect(() =>{
    //     console.log("Nodes: ", noseNodes);
    // });
    return (
        <group>
            {/* <primitive object={nodes.polygon0} /> */}
            <primitive object={bodyNodes.femLower} />
            <primitive object={bodyNodes.femUpper} />
            <primitive object={headNodes[headNode]} />
            <primitive object={hairNodes[hairNode]} />
            <group position={[0, 1.5, 0.28]}>
                <mesh scale={[-1, 1, 1]} position={[-0.12, 0, 0]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={eyeTexture} transparent alphaTest={0.5} depthWrite={false} />
                </mesh>
                <mesh position={[0.12, 0, 0]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={eyeTexture} transparent alphaTest={0.5} depthWrite={false}/>
                </mesh>
                <mesh position={[0, -0.15, 0]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={mouthTexture} transparent alphaTest={0.5} depthWrite={false}/>
                </mesh>
                {/* <mesh position={[-0.05, -0.07, 0.015]}>
                    <planeGeometry args={[0.1, 0.1]} />
                    <meshBasicMaterial map={noseTexture} transparent color="black"/>
                </mesh>
                <mesh scale={[-1, 1, 1]} position={[0.05, -0.07, 0.015]}>
                    <planeGeometry args={[0.1, 0.1]} />
                    <meshBasicMaterial map={noseTexture} transparent color="black"/>
                </mesh> */}
            </group>
            <group>
                {/* <mesh geometry={(noseNodes.Nose1_Mesh_1 as THREE.Mesh).geometry}>
                    <meshBasicMaterial map={noseTexture} transparent />
                </mesh> */}

                <primitive object={noseNodes[noseName]}>
                    <mesh geometry={(noseNodes[noseMesh] as THREE.Mesh).geometry}>
                        <meshBasicMaterial map={noseTexture} transparent color="black" alphaTest={0.5} depthWrite={false} />
                    </mesh>
                </primitive>

            </group>
        </group>
    );
}