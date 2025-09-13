'use client';

import { context } from '@react-three/fiber';
import { createContext, ReactNode, useContext, useState, Dispatch } from 'react';
import { string } from 'three/tsl';

interface ModelContextProviderProps{
    children: ReactNode;
}

export interface EyePosition{
    x: number;
    y: number;
}

interface Model {
    headNode: string;
    hairNode: string;
    bodyNode: string;
    noseNode: string;
    eyeOffset: [number, number];
    mouthOffset: [number, number];
    eyePosition: EyePosition;
    mouthPosition: number;
}


interface ModelContextType {
    model: Model;
    setModel: Dispatch<any>;

    headNode: string;
    setHeadNode: Dispatch<any>;

    hairNode: string;
    setHairNode: Dispatch<any>;

    // bodyNode: string;
    // setBodyNode: Dispatch<any>;

    noseNode: string;
    setNoseNode: Dispatch<any>;

    eyeOffset: [number, number];
    setEyeOffset: Dispatch<any>;

    mouthOffset: [number, number];
    setMouthOffset: Dispatch<any>;

    eyePosition: EyePosition;
    setEyePosition: Dispatch<any>;

    mouthPosition: number;
    setMouthPosition: Dispatch<any>;
}

const defaultEyePosition: EyePosition = {
    x: 0.12,
    y: 0,
}

const defaultModel: Model = {
  headNode: 'Head5',
  hairNode: 'Hair1',
  bodyNode: '',
  noseNode: 'Nose1',
  eyeOffset: [1,1], //X can't be > 2, and Y can't be > 19
  mouthOffset: [1,1], // X can't be > 2, Y can't be > 11
  eyePosition: defaultEyePosition,
  mouthPosition: -0.15, // number just representing the y position of the mouth variable
};

// const defaultColor: Color = {
//     headColor: "peachfuzz",
//     hairColor: "black",
//     shirtColor: "skyblue",
//     pantColor: "grey",
// }

const ModelContext = createContext<ModelContextType>({
    model: defaultModel,
    setModel: () => {},

    headNode: defaultModel.headNode,
    setHeadNode: () => {},

    hairNode: defaultModel.hairNode,
    setHairNode: () => {},
    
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

});

export const useModelContext = () => useContext(ModelContext);

export default function ModelContextProvider({
    children,
}: ModelContextProviderProps){
    const [model, setModel] = useState(defaultModel);
    const [hairNode, setHairNode] = useState('Hair1');
    const [headNode, setHeadNode] = useState('Head1')
    // const [bodyNode, setBodyNode] = useState();
    const [noseNode, setNoseNode] = useState('Nose1');
    const [eyeOffset, setEyeOffset] = useState<[number, number]>([1,1]);
    const [mouthOffset, setMouthOffset] = useState<[number, number]>([1,1]);
    const [eyePosition, setEyePosition] = useState(defaultEyePosition);
    const [mouthPosition, setMouthPosition] = useState(-0.15);

    const contextValue = {
        model, setModel,
        hairNode, setHairNode,
        headNode, setHeadNode,
        noseNode, setNoseNode,
        eyeOffset, setEyeOffset,
        mouthOffset, setMouthOffset,
        eyePosition, setEyePosition,
        mouthPosition, setMouthPosition,
    }

    return(
        <ModelContext.Provider value ={contextValue}>
            {children}
        </ModelContext.Provider>
    );
}