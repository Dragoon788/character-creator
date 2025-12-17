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
    eyeNode: string;
    mouthNode: string;
    eyePosition: { x: number; y: number };
    nosePosition: { x: number; y: number };
    mouthPosition: { x: number; y: number; z: number };
    hairPosition: { x:number; y:number };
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

    eyeNode: string;
    setEyeNode: Dispatch<any>;

    mouthNode: string;
    setMouthNode: Dispatch<any>;

    eyePosition: { x: number; y: number };
    setEyePosition: Dispatch<any>;

    nosePosition: { x: number; y: number }
    setNosePosition: Dispatch<any>;

    mouthPosition: { x: number; y: number; z: number; }
    setMouthPosition: Dispatch<any>;

    hairPosition: { x: number; y:number }
    setHairPosition: Dispatch<any>;

    currAssets: currAssets;
    setCurrAssets: Dispatch<any>;
}


export const defaultModel: Model = {
  headNode: 'head000',
  hairNode: 'hair000',
  bodyNode: 'body000',
  noseNode: 'nose000',
  eyeNode: 'eye000',
  mouthNode: 'mouth000',
  eyePosition: { x: 0.05, y: 0.27 },
  nosePosition: { x: 0, y: 0.16 },
  mouthPosition: { x: 0, y: 0.05, z: 0.25 },
  hairPosition: {x: 0, y: 0.69}
};

const defaultCurrAssets: currAssets = {
    Head: 'head000',
    Hair: 'hair000',
    Nose: 'nose000',
    Eyes: 'eye000',
    Mouth: 'mouth000',
    Body: 'body000',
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

    eyeNode: defaultModel.eyeNode,
    setEyeNode: () => {},

    mouthNode: defaultModel.mouthNode,
    setMouthNode: () => {},

    eyePosition: defaultModel.eyePosition,
    setEyePosition: () => {},

    mouthPosition: defaultModel.mouthPosition,
    setMouthPosition: () => {},
    
    nosePosition: defaultModel.nosePosition,
    setNosePosition: () => {},
    
    hairPosition: defaultModel.hairPosition,
    setHairPosition: () => {},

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
    const [eyeNode, setEyeNode] = useState(defaultModel.eyeNode);
    const [mouthNode, setMouthNode] = useState(defaultModel.mouthNode);
    const [eyePosition, setEyePosition] = useState<{ x: number; y: number }>(defaultModel.eyePosition);
    const [mouthPosition, setMouthPosition] = useState<{ x: number; y:number; z:number;}>(defaultModel.mouthPosition);
    const [nosePosition, setNosePosition] = useState<{ x: number; y:number}>(defaultModel.nosePosition);
    const [hairPosition, setHairPosition] = useState<{ x: number; y:number}>(defaultModel.hairPosition);
    const [currAssets, setCurrAssets] = useState<currAssets>(defaultCurrAssets);

    const contextValue = {
        model, setModel,
        hairNode, setHairNode,
        headNode, setHeadNode,
        bodyNode, setBodyNode,
        noseNode, setNoseNode,
        eyeNode, setEyeNode,
        mouthNode, setMouthNode,
        eyePosition, setEyePosition,
        mouthPosition, setMouthPosition,
        nosePosition, setNosePosition,
        hairPosition, setHairPosition,
        currAssets, setCurrAssets,
    }

    return(
        <ModelContext.Provider value ={contextValue}>
            {children}
        </ModelContext.Provider>
    );
}