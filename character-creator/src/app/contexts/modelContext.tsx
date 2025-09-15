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
    eyeOffset: [number, number];
    mouthOffset: [number, number];
    eyePosition: [number, number];
    nosePosition: number;
    mouthPosition: number;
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

    eyeOffset: [number, number];
    setEyeOffset: Dispatch<any>;

    mouthOffset: [number, number];
    setMouthOffset: Dispatch<any>;

    eyePosition: [number, number];
    setEyePosition: Dispatch<any>;

    nosePosition: number;
    setNosePosition: Dispatch<any>;

    mouthPosition: number;
    setMouthPosition: Dispatch<any>;

    currAssets: currAssets;
    setCurrAssets: Dispatch<any>;
}


const defaultModel: Model = {
  headNode: 'Head1',
  hairNode: 'Hair1',
  bodyNode: 'male',
  noseNode: 'Nose1',
  eyeOffset: [1,1], //X can't be > 2, and Y can't be > 19
  mouthOffset: [1,1], // X can't be > 2, Y can't be > 11
  eyePosition: [0.12,0],
  nosePosition: 0,
  mouthPosition: -0.15,
};

const defaultCurrAssets: currAssets = {
    Head: 'Head1',
    Hair: 'Hair1',
    Nose: 'Nose1',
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
    const [hairNode, setHairNode] = useState('Hair1');
    const [headNode, setHeadNode] = useState('Head1')
    const [bodyNode, setBodyNode] = useState('male');
    const [noseNode, setNoseNode] = useState('Nose1');
    const [eyeOffset, setEyeOffset] = useState<[number, number]>([1,1]);
    const [mouthOffset, setMouthOffset] = useState<[number, number]>([1,1]);
    const [eyePosition, setEyePosition] = useState<[number,number]>([0.12,0]);
    const [mouthPosition, setMouthPosition] = useState(-0.15);
    const [nosePosition, setNosePosition] = useState(0);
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