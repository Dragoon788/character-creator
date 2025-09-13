'use client';
import ColorButton from './colorButton';
import { Color } from './faceMods';

interface colorSelectorProps {
    colorList: Color[];
}

export default function ColorSelector( { colorList } : colorSelectorProps){
    // console.log(assetList);
    return(
        <div className="flex flex-wrap justify-center items-center w-[550px] h-[100px] bg-blue-500">
            {colorList.map((color) => 
                <ColorButton key={color.colorName} colorName={color.colorName} imagePath={"Hair1.png"} />
                )}
        </div>

    );
}