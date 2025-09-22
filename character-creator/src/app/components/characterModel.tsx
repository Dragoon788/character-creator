import { useGLTF, useTexture, useAnimations } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useModelContext, Model } from '@/app/contexts/modelContext';
import { useColorContext, Color } from '@/app/contexts/colorContext';

interface CharacterProps{
    model: Model;
    color: Color;
}

export default function Character( { model, color }: CharacterProps){
    const { nodes : bodyNodes, materials : bodyMaterials, scene: bodyScene, animations: bodyAnimations} = useGLTF("/models/weeBodies.glb");
    const { nodes: headNodes, materials: headMaterials, scene : headScene} = useGLTF("/models/weeHeads.glb");
    const { nodes: hairNodes, materials: hairMaterials, scene : hairScene} = useGLTF("/models/weeHair.glb");
    const { nodes: noseNodes, materials: noseMaterials, scene : noseScene } = useGLTF("/models/weeNoses.glb");

    // const { headNode, hairNode, bodyNode, noseNode, eyeOffset, mouthOffset, eyePosition, mouthPosition, nosePosition } = useModelContext();
    // const { color } = useColorContext();
    const { actions } = useAnimations(bodyAnimations, bodyScene)

    useEffect(() => {
        if (actions.weeIdle) {
        actions.weeIdle.play()
        }
    }, [actions])


    // const shadowMap = useTexture("/textures/shadow.png");
    // const envMap = useTexture("/textures/env0.png");
    // const textures = useTexture({
    //     map: "/textures/env0.png",
    //     normalMap: "/textures/env1.png",
    //     aoMap: "/textures/shadow.png",
    // });
    // console.log(model.eyeOffset);
    const eyeTexture = useTexture("/textures/eyes.png");
    eyeTexture.repeat.set(1/3, 1/20);
    eyeTexture.offset.set(model.eyeOffset.xOffset/3, model.eyeOffset.yOffset/20);
    const mouthTexture = useTexture("/textures/mouths.png");
    mouthTexture.repeat.set(1/3, 1/12);
    mouthTexture.offset.set(model.mouthOffset.xOffset/3, model.mouthOffset.yOffset/12);
    
    const browTexture = useTexture("/textures/eyebrows.png");
    browTexture.repeat.set(1/4, 1/6);
    browTexture.offset.set(1/4,1/5);

    const noseString = "/textures/" + model.noseNode + ".png";
    const noseName = model.noseNode + "_Mesh";
    const noseMesh = model.noseNode + "_Mesh_1";
    
    const bodyLower = model.bodyNode + "Lower";
    const bodyUpper = model.bodyNode + "Upper";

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
    (bodyNodes[bodyLower] as THREE.SkinnedMesh).material = new THREE.MeshStandardMaterial({ color: color.pantColor});
    (bodyNodes[bodyUpper] as THREE.SkinnedMesh).material = new THREE.MeshStandardMaterial({ color: color.shirtColor});

    // Head Polygons (each node represents a different head that can be used)
    (headNodes[model.headNode] as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color : color.headColor });

    // Hair Polygons ()
    (hairNodes[model.hairNode] as THREE.Mesh).material = new THREE.MeshStandardMaterial({
        color: color.hairColor,
        side: THREE.DoubleSide
    });

    // Nose Polygons ()
    (noseNodes[noseName] as THREE.Mesh).material = new THREE.MeshStandardMaterial({ color: color.headColor});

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
            <primitive object={bodyScene}/>
            <primitive object={headNodes[model.headNode]}/>
            <primitive object={hairNodes[model.hairNode]} position={[0,-0.01,0]}/>
            <group position={[0, 1.5, 0.27]}>
                <mesh scale={[-1, 1, 1]} position={[-model.eyePosition.x, model.eyePosition.y, 0]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={eyeTexture} transparent alphaTest={0.5} depthWrite={false} />
                </mesh>
                <mesh position={[model.eyePosition.x, model.eyePosition.y, 0]}>
                    <planeGeometry args={[0.2, 0.2]} />
                    <meshBasicMaterial map={eyeTexture} transparent alphaTest={0.5} depthWrite={false}/>
                </mesh>
                <mesh position={[0, model.mouthPosition.y, 0]}>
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

                <primitive object={noseNodes[noseName]} position={[0, model.nosePosition.y, 0]}>
                    <mesh geometry={(noseNodes[noseMesh] as THREE.Mesh).geometry}>
                        <meshBasicMaterial map={noseTexture} transparent color="black" alphaTest={0.5} depthWrite={false} />
                    </mesh>
                </primitive>

            </group>
        </group>
    );
}