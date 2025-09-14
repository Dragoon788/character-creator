'use client';
import ColorButton from './colorButton';
import { ColorType } from './faceMods';

interface colorSelectorProps {
    colorList: ColorType[];
}

export default function ColorSelector( { colorList } : colorSelectorProps){
    // console.log(assetList);
    return(
        <div className="absolute z-50 flex flex-wrap justify-center items-center w-full h-1/6">
            {colorList.map((color) => 
                <ColorButton key={color.colorName} colorName={color.colorName} imagePath={"Hair1.png"} />
                )}
        </div>

    );
}