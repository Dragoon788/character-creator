'use client';

import { createContext, ReactNode, useContext, useState, Dispatch } from 'react';

interface ModelContextProviderProps{
    children: ReactNode;
}

export interface Model {
    headNode: string;
    hairNode: string;
    bodyNode: string;
    noseNode: string;
    eyeOffset: { xOffset: number; yOffset: number };
    mouthOffset: { xOffset: number; yOffset: number };
    eyePosition: { x: number; y: number };
    nosePosition: { x: number; y: number };
    mouthPosition: { x: number; y: number };
}


export interface currAssets{
    [key: string]: string;
    Head: string;
    Hair: string;
    Body: string;
    Nose: string;
    Eyes: string;
    Mouth: string;
}


interface ModelContextType {
    model: Model;
    setModel: Dispatch<any>;

    headNode: string;
    setHeadNode: Dispatch<any>;

    hairNode: string;
    setHairNode: Dispatch<any>;

    bodyNode: string;
    setBodyNode: Dispatch<any>;

    noseNode: string;
    setNoseNode: Dispatch<any>;

    eyeOffset: { xOffset: number; yOffset: number };
    setEyeOffset: Dispatch<any>;

    mouthOffset: { xOffset: number; yOffset: number };
    setMouthOffset: Dispatch<any>;

    eyePosition: { x: number; y: number };
    setEyePosition: Dispatch<any>;

    nosePosition: { x: number; y: number }
    setNosePosition: Dispatch<any>;

    mouthPosition: { x: number; y: number }
    setMouthPosition: Dispatch<any>;

    currAssets: currAssets;
    setCurrAssets: Dispatch<any>;
}


const defaultModel: Model = {
  headNode: 'head000',
  hairNode: 'hair000',
  bodyNode: 'body000',
  noseNode: 'nose000',
  eyeOffset: {xOffset: 1, yOffset: 1}, //xOffset can't be > 2, and yOffset can't be > 19
  mouthOffset: {xOffset: 1, yOffset:1}, // yOffset can't be > 2, yOffset can't be > 11
  eyePosition: { x: 0.12, y: 0 },
  nosePosition: { x: 0, y: 0 },
  mouthPosition: { x: 0, y:-0.15 },
};

const defaultCurrAssets: currAssets = {
    Head: 'head000',
    Hair: 'hair000',
    Nose: 'nose000',
    Body: 'weeBodies',
    Eyes: 'Eye1',
    Mouth: 'Mouth1',
}

const ModelContext = createContext<ModelContextType>({
    model: defaultModel,
    setModel: () => {},

    headNode: defaultModel.headNode,
    setHeadNode: () => {},

    hairNode: defaultModel.hairNode,
    setHairNode: () => {},

    bodyNode: defaultModel.bodyNode,
    setBodyNode: () => {},
    
    noseNode: defaultModel.noseNode,
    setNoseNode: () => {},

    eyeOffset: defaultModel.eyeOffset,
    setEyeOffset: () => {},

    mouthOffset: defaultModel.mouthOffset,
    setMouthOffset: () => {},

    eyePosition: defaultModel.eyePosition,
    setEyePosition: () => {},

    mouthPosition: defaultModel.mouthPosition,
    setMouthPosition: () => {},
    
    nosePosition: defaultModel.nosePosition,
    setNosePosition: () => {},

    currAssets: defaultCurrAssets,
    setCurrAssets: () => {},

});

export const useModelContext = () => useContext(ModelContext);

export default function ModelContextProvider({
    children,
}: ModelContextProviderProps){
    const [model, setModel] = useState(defaultModel);
    const [hairNode, setHairNode] = useState(defaultModel.hairNode);
    const [headNode, setHeadNode] = useState(defaultModel.headNode)
    const [bodyNode, setBodyNode] = useState(defaultModel.bodyNode);
    const [noseNode, setNoseNode] = useState(defaultModel.noseNode);
    const [eyeOffset, setEyeOffset] = useState<{ xOffset: number; yOffset: number }>(defaultModel.eyeOffset);
    const [mouthOffset, setMouthOffset] = useState<{ xOffset: number; yOffset: number }>(defaultModel.mouthOffset);
    const [eyePosition, setEyePosition] = useState<{ x: number; y: number }>(defaultModel.eyePosition);
    const [mouthPosition, setMouthPosition] = useState<{ x: number; y:number}>(defaultModel.mouthPosition);
    const [nosePosition, setNosePosition] = useState<{ x: number; y:number}>(defaultModel.nosePosition);
    const [currAssets, setCurrAssets] = useState<currAssets>(defaultCurrAssets);

    const contextValue = {
        model, setModel,
        hairNode, setHairNode,
        headNode, setHeadNode,
        bodyNode, setBodyNode,
        noseNode, setNoseNode,
        eyeOffset, setEyeOffset,
        mouthOffset, setMouthOffset,
        eyePosition, setEyePosition,
        mouthPosition, setMouthPosition,
        nosePosition, setNosePosition,
        currAssets, setCurrAssets,
    }

    return(
        <ModelContext.Provider value ={contextValue}>
            {children}
        </ModelContext.Provider>
    );
}