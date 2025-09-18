'use client';
import { useColorContext, Color } from '@/app/contexts/colorContext';
import { useCategoryContext } from '../contexts/categoryContext';

interface colorButtonProps{
    colorName: string;
    imagePath: string;
}

export default function ColorButton({ colorName, imagePath}: colorButtonProps){
    // getting our appropriate values in our colorContext
    const { color, setColor } = useColorContext();
    const { category } = useCategoryContext();

    // Record to properly map our category Name to our proper key in our color object in colorContext
    const setters: Record <string, string> ={
        "Head": "headColor",
        "Hair": "hairColor",
        "Body": "shirtColor"
    }
    const key = setters[category];

    // Helper function for selecting the color 
    const onSelectColor = () =>{
        if (key) {
            setColor((prev: Color) => ({ ...prev, [key]: colorName }));
        }
        else{
            console.warn(`No setter found for category: ${category}`);
            return;
        }
    }

    return(
        <a className={
            colorName === color[key]
            ? `w-1/8 aspect-square rounded overflow-hidden shadow-lg m-3 border-3 border-blue-500`
            : `w-1/8 aspect-square rounded overflow-hidden shadow-lg m-3`
            }
            style={{ backgroundColor: colorName }}
            onClick = {() => onSelectColor()}
        >
        </a>
    );
}