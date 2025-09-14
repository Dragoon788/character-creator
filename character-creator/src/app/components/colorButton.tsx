'use client';
import { useColorContext, Color } from '@/app/contexts/colorContext';
import { useCategoryContext } from '../contexts/categoryContext';

interface colorButtonProps{
    colorName: string;
    imagePath: string;
}

export default function ColorButton({ colorName, imagePath}: colorButtonProps){
    const { color, setColor, currColor, setCurrColor } = useColorContext();
    const { category } = useCategoryContext();

    const setters: Record <string, string> ={
        "Head": "headColor",
        "Hair": "hairColor",
        "Body": "shirtColor"
    }

    const onSelectAsset = () =>{
        const key = setters[category];
        if (!key) {
            console.warn(`No setter found for category: ${category}`);
            return;
        }
        setColor((prev: Color) => ({ ...prev, [key]: colorName }));
        setCurrColor(colorName);
        // console.log(colorName)
    }

    return(
        <div className={
            colorName === currColor
            ? "w-20 h-15 rounded overflow-hidden shadow-lg m-3 border-3 border-blue-500"
            : "w-20 h-15 rounded overflow-hidden shadow-lg m-3"
        }>
            <button 
                type="button" 
                onClick={() => onSelectAsset()}
            >
                {colorName}
                {/* <img className="w-full h-full items-center" src={imagePath} alt={imagePath}/> */}
            </button>
        </div>
    );
}