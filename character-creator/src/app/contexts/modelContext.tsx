'use client';

import { context } from '@react-three/fiber';
import { createContext, ReactNode, useContext, useState, Dispatch } from 'react';
import { string } from 'three/tsl';

interface ModelContextProviderProps{
    children: ReactNode;
}

interface Model {
    headNode: string;
    hairNode: string;
    bodyNode: string;
    noseNode: string;
    eyeOffset: [number, number];
    mouthOffset: [number, number];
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
}

const defaultModel: Model = {
  headNode: 'Head5',
  hairNode: 'Hair1',
  bodyNode: '',
  noseNode: 'Nose1',
  eyeOffset: [1,1], //X can't be > 3, and Y can't be > 20
  mouthOffset: [1,1], // X can't be > 3, Y can't be > 12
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

    const contextValue = {
        model, setModel,
        hairNode, setHairNode,
        headNode, setHeadNode,
        noseNode, setNoseNode,
        eyeOffset, setEyeOffset,
        mouthOffset, setMouthOffset,
    }

    return(
        <ModelContext.Provider value ={contextValue}>
            {children}
        </ModelContext.Provider>
    );
}