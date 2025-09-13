'use client';
import ControlButton from './controlButton';

interface controlProps {
    category: string;
}

export default function Controls( { category } : controlProps){
    // console.log(categoryList);
    
    return(
        <div className="flex items-center w-[550px] h-[100px] bg-blue-500">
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
        </div>
    );
}