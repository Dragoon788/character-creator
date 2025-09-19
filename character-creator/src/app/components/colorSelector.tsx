'use client';
import ColorButton from './colorButton';

interface colorSelectorProps {
    // list of colors for current category that we are using to map our colorList
    colorList: string[];
}

export default function ColorSelector( { colorList } : colorSelectorProps){
    // console.log(assetList);
    return(
        <div className="absolute z-50 flex flex-wrap justify-center items-center w-full h-1/6 gap-3">
            {colorList.map((color) => 
                <ColorButton key={color} colorName={color} imagePath={"Hair1.png"} />
                )}
        </div>

    );
}