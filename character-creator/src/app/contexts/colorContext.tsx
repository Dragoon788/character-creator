'use client';

import { createContext, ReactNode, useContext, useState, Dispatch } from 'react';
import { string } from 'three/tsl';

interface ColorContextProviderProps{
    children: ReactNode;
}

export interface Color {
    headColor: string;
    hairColor: string;
    shirtColor: string;
    pantColor: string;
}

interface ColorContextType {
    color: Color;
    setColor: Dispatch<any>;
    currColor: string;
    setCurrColor: Dispatch<any>;
}

const defaultColor: Color = {
    headColor: "peachpuff",
    hairColor: "yellow",
    shirtColor: "skyblue",
    pantColor: "black",
}

const ColorContext = createContext<ColorContextType>({
    color: defaultColor,
    setColor: () => {},
    currColor: defaultColor.headColor,
    setCurrColor: () => {},
});

export const useColorContext = () => useContext(ColorContext);

export default function ColorContextProvider({
    children,
}: ColorContextProviderProps){
    const [color, setColor] = useState(defaultColor);
    const [currColor, setCurrColor] = useState(defaultColor.headColor);

    return(
        <ColorContext.Provider value ={{ color, setColor, currColor,  setCurrColor}}>
            {children}
        </ColorContext.Provider>
    );
}