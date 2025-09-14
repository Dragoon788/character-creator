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
            {category === "Eyes" && (
                <>
                <ControlButton isPositive={true} isX={true} category="Eyes" buttonIcon=">" />
                <ControlButton isPositive={false} isX={true} category="Eyes" buttonIcon="<" />
                <ControlButton isPositive={true} isX={false} category="Eyes" buttonIcon="^" />
                <ControlButton isPositive={false} isX={false} category="Eyes" buttonIcon="v" />
                </>
            )}

            {category === "Mouth" && (
                <>
                {/* Only vertical controls for mouth */}
                <ControlButton isPositive={true} isX={false} category="Mouth" buttonIcon="^" />
                <ControlButton isPositive={false} isX={false} category="Mouth" buttonIcon="v" />
                </>
            )}
            {category === "Nose" && (
                <>
                {/* Only vertical controls for Nose */}
                <ControlButton isPositive={true} isX={false} category="Nose" buttonIcon="^" />
                <ControlButton isPositive={false} isX={false} category="Nose" buttonIcon="v" />
                </>
            )}
        </div>
    );
}