import * as THREE from "three";
import { useGLTF, useTexture } from "@react-three/drei";

import { Model } from "@/app/contexts/modelContext"

interface FacePlateProps {
    skeleton: THREE.Skeleton;
    model: Model
}

export default function FacePlate( {skeleton, model} : FacePlateProps) {
    const { nodes : eye1Node } = useGLTF('/models/Eyes/Eye1.glb');
    const { nodes : eye2Node } = useGLTF('/models/Eyes/Eye2.glb');
    const { nodes : mouthNode } = useGLTF('/models/Mouth/Mouth.glb');

    const eye1Mesh = eye1Node.Eye1 as THREE.SkinnedMesh;
    const eye2Mesh = eye2Node.Eye2 as THREE.SkinnedMesh;
    const mouthMesh = mouthNode.Mouth as THREE.SkinnedMesh;


    const eyeTexture = useTexture("/textures/eyes.png");
    eyeTexture.repeat.set(1/3, 1/20);
    eyeTexture.offset.set(model.eyeOffset.xOffset/3, model.eyeOffset.yOffset/20);
    const mouthTexture = useTexture("/textures/mouths.png");
    mouthTexture.repeat.set(1/3, 1/12);
    mouthTexture.offset.set(model.mouthOffset.xOffset/3, model.mouthOffset.yOffset/12);

    return (
        <group position={[0, 1.5, 0.27]}>
            <skinnedMesh key={"Eye1"} geometry={eye1Mesh.geometry} skeleton={skeleton} scale={[-1.5, 1.5, 1.5]} position={[model.eyePosition.x, model.eyePosition.y, 0]} >
                <meshBasicMaterial
                    map={eyeTexture}
                    transparent
                    alphaTest={0.5}
                    depthWrite={false}
                    side={THREE.DoubleSide}
                />
            </skinnedMesh> 
            <skinnedMesh key={"Eye2"} geometry={eye2Mesh.geometry} skeleton={skeleton} scale={1.5} position={[model.eyePosition.x, model.eyePosition.y, 0]}>
                <meshBasicMaterial
                    map={eyeTexture}
                    transparent
                    alphaTest={0.5}
                    depthWrite={false}
                    side={THREE.DoubleSide}
                />
            </skinnedMesh> 
            <skinnedMesh key={"Mouth"} geometry={mouthMesh.geometry} skeleton={skeleton} position={[0, model.mouthPosition.y, 0]}>
                <meshBasicMaterial
                    map={mouthTexture}
                    transparent
                    alphaTest={0.5}
                    depthWrite={false}
                    side={THREE.DoubleSide}
                />
            </skinnedMesh> 
        </group>
    );
}
