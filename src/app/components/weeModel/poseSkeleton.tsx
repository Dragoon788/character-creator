import React, { useEffect, useMemo } from 'react';
import { useModelContext, defaultModel } from '@/app/contexts/modelContext';
import * as THREE from 'three';

interface SkeletonProps {
  skeleton: THREE.Skeleton
}

// Headless component for modifying the positions of bones

export default function PoseSkeleton ({ skeleton } : SkeletonProps) {
    const {eyePosition, mouthPosition, nosePosition, headNode, hairPosition, setHairPosition, setMouthPosition} = useModelContext();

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

    // Handle Position changes for eyes, mouth, and nose
    // eyes
    useEffect(() => {
    if (bones.eyeL){
        bones.eyeL.position.x = eyePosition.x;
        bones.eyeL.position.y = eyePosition.y;
    }
    if (bones.eyeR){
        bones.eyeR.position.x = -(eyePosition.x);
        bones.eyeR.position.y = eyePosition.y;
    }
    }, [eyePosition]);
    // mouth
    useEffect(() => {
    if (bones.mouth){
        bones.mouth.position.y = mouthPosition.y;
    }
    }, [mouthPosition]);
    // nose
    useEffect(() => {
    if (bones.nose){
        bones.nose.position.y = nosePosition.y;
    }
    }, [nosePosition]);
    // //
    //
    
    // Handle position changes depending on head (for hair and mouth)
    useEffect(() => {
        if (bones.hair){
            const baseHairPosition = defaultModel.hairPosition.y;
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
                const yPosition = newHairPosition[headNode] + baseHairPosition;
                bones.hair.position.y = yPosition;
            }
            else{
                bones.hair.position.y = baseHairPosition;
            }
            setHairPosition({x: hairPosition.x, y: bones.hair.position.y});
        } 
        if (bones.mouth){
            const baseMouthPosition = defaultModel.mouthPosition.z;
            const newMouthPosition: Record<string, number> = {
                "head001": 0.01,
                "head004": 0.02,
                "head005": 0.01,
                "head006": 0.02,
                "head007": 0.02,
                "head008": 0.005,
                "head009": 0.01,
                "head011": 0.01,
            }
            if (newMouthPosition[headNode]){
                const zPosition = newMouthPosition[headNode] + baseMouthPosition;
                bones.mouth.position.z = zPosition;
            }
            else{
                bones.mouth.position.z = baseMouthPosition;
            }
            setMouthPosition({x: mouthPosition.x, y: mouthPosition.y, z:bones.mouth.position.z});
        }
    }, [headNode]);
    // //
    // 
    return(
        <></>
    );
}