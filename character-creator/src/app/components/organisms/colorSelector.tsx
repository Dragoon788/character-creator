'use client';
import ColorButton from '../molecules/colorButton';

interface colorSelectorProps {
    // list of colors for current category that we are using to map our colorList
    colorList: string[];
}

export default function ColorSelector( { colorList } : colorSelectorProps){
    // console.log(assetList);
    return(
        <div className="absolute z-25 flex justify-center items-center w-full h-1/6 gap-3 overflow-x-scroll scrollbar-hide">
            {colorList.map((color) => 
                <ColorButton key={color} colorName={color} imagePath={"Hair1.png"} />
                )}
        </div>

    );
}