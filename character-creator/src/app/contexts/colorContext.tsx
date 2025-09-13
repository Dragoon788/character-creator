'use client';

import { createContext, ReactNode, useContext, useState, Dispatch } from 'react';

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
}

const defaultColor: Color = {
    headColor: "peachpuff",
    hairColor: "yellow",
    shirtColor: "hotpink",
    pantColor: "skyblue",
}

const ColorContext = createContext<ColorContextType>({
    color: defaultColor,
    setColor: () => {},
});

export const useColorContext = () => useContext(ColorContext);

export default function ColorContextProvider({
    children,
}: ColorContextProviderProps){
    const [color, setColor] = useState(defaultColor)

    return(
        <ColorContext.Provider value ={{ color, setColor }}>
            {children}
        </ColorContext.Provider>
    );
}