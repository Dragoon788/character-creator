'use client';
import ControlButton from './controlButton';
import ColorSelector from './colorSelector';

interface controlProps {
    category: string;
}

export default function Controls( { category } : controlProps){
    // console.log(categoryList);
    
    return(
        <div className="absolute z-50 flex flex-wrap justify-center items-center w-full h-1/6">
            <ControlButton increment={{x: 0, y: 0.01}} categoryName={category} buttonIcon="^"/>
            <ControlButton increment={{x: 0 , y: -0.01}} categoryName={category} buttonIcon="v" />
            {category === "Eyes" && (
                <>
                    <ControlButton increment={{x: 0.01, y:0}} categoryName="Eyes" buttonIcon=">" />
                    <ControlButton increment={{x: -0.01, y:0}} categoryName="Eyes" buttonIcon="<" />
                </>
            )}
        </div>
    );
}