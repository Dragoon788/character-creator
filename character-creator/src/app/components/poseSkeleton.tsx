import React, { useRef, Suspense, useEffect, useMemo } from 'react';
import { useGLTF, useAnimations, useTexture } from '@react-three/drei';
import { Model, useModelContext, defaultModel } from '@/app/contexts/modelContext';
import { Color } from '@/app/contexts/colorContext';
import * as THREE from 'three';
import { BodyPart } from './Asset';

interface SkeletonProps {
  skeleton: THREE.Skeleton
}

export default function PoseSkeleton ({ skeleton } : SkeletonProps) {
    const {eyePosition, mouthPosition, nosePosition, headNode, setHairPosition} = useModelContext();

    // Retrieve the bone references to modify position
    const bones = useMemo(() => {
    return {
        eyeL: skeleton.getBoneByName("eyeL"),
        eyeR: skeleton.getBoneByName("eyeR"),
        mouth: skeleton.getBoneByName("mouth"),
        nose: skeleton.getBoneByName("nose"),
        hair: skeleton.getBoneByName("hair"),
    }
    }, [skeleton]);

    // Handle Position changes for eyes, mouth, and nose, and hair
    // 
    useEffect(() => {
    if (bones.eyeL){
        bones.eyeL.position.x = eyePosition.x;
        bones.eyeL.position.y = eyePosition.y;
    }
    if (bones.eyeR){
        bones.eyeR.position.x = -(eyePosition.x);
        bones.eyeR.position.y = eyePosition.y;
        // console.log(bones.eyeR.position);
    }
    }, [eyePosition]);
    useEffect(() => {
    if (bones.mouth){
        bones.mouth.position.y = mouthPosition.y;
    }
    }, [mouthPosition]);
    useEffect(() => {
    if (bones.nose){
        bones.nose.position.y = nosePosition.y;
    }
    }, [nosePosition]);
    useEffect(() => {
    if (bones.hair){
        const basePosition = defaultModel.hairPosition.y;
        const newHairPosition: Record<string, number> = {
            "head003": 0.1,
            "head004": 0.05,
            "head006": 0.04,
            "head007": 0.04,
            "head009": 0.1,
            "head010": 0.1,
            "head011": 0.12,
        }

        if (newHairPosition[headNode]){
            const yPosition = newHairPosition[headNode] + basePosition;
            bones.hair.position.y = yPosition;
        }
        else{
            bones.hair.position.y = basePosition;
        }
        setHairPosition(bones.hair.position.y);
    } 
    }, [headNode]);
    // //
    // 
    return(
        <></>
    );
}