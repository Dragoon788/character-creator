'use client';

import { createContext, ReactNode, useContext, useState, Dispatch } from 'react';
import {ColorType} from '../components/faceMods';

interface ColorContextProviderProps{
    children: ReactNode;
}

export type currAssets = Record<string, string>;

export interface Color {
    [key: string]: string;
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
    colorList: ColorType[];
    setColorList: Dispatch<any>;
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
    colorList: [],
    setColorList: () => {},
});

export const useColorContext = () => useContext(ColorContext);

export default function ColorContextProvider({
    children,
}: ColorContextProviderProps){
    const [color, setColor] = useState(defaultColor);
    const [currColor, setCurrColor] = useState(defaultColor.headColor);
    const [colorList, setColorList] = useState([]);

    return(
        <ColorContext.Provider value ={{ color, setColor, currColor,  setCurrColor, colorList, setColorList}}>
            {children}
        </ColorContext.Provider>
    );
}