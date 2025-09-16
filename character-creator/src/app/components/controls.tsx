'use client';
import ControlButton from './controlButton';

interface controlProps {
    category: string;
}

export default function Controls( { category } : controlProps){
    
    return(
        // Component for organizing the different buttons we see for our facial controls
        <div className="absolute z-50 flex flex-wrap justify-center items-center w-full h-1/6">
            {/* Vertical buttons */}
            <ControlButton increment={{x: 0, y: 0.01}} categoryName={category} buttonIcon="^"/>
            <ControlButton increment={{x: 0 , y: -0.01}} categoryName={category} buttonIcon="v" />
            {category === "Eyes" && (
                <>
                    {/* Horizontal buttons */}
                    <ControlButton increment={{x: 0.01, y:0}} categoryName="Eyes" buttonIcon=">" />
                    <ControlButton increment={{x: -0.01, y:0}} categoryName="Eyes" buttonIcon="<" />
                </>
            )}
        </div>
    );
}