'use client';
import ControlButton from '../molecules/controlButton';
import { ChevronsRightLeft, ChevronsLeftRight, ChevronsUp, ChevronsDown } from 'lucide-react';


interface controlProps {
    category: string;
}

export default function Controls( { category } : controlProps){
    
    return(
        // Component for organizing the different buttons we see for our facial controls
        <div className="absolute z-50 flex justify-center items-center w-full h-1/6">
            {/* Vertical buttons */}
            <ControlButton increment={{x: 0, y: 0.01}} categoryName={category} buttonIcon={<ChevronsUp/>}/>
            <ControlButton increment={{x: 0 , y: -0.01}} categoryName={category} buttonIcon={<ChevronsDown/>} />
            {category === "Eyes" && (
                <>
                    {/* Horizontal buttons */}
                    <ControlButton increment={{x: 0.01, y:0}} categoryName="Eyes" buttonIcon={<ChevronsLeftRight/>} />
                    <ControlButton increment={{x: -0.01, y:0}} categoryName="Eyes" buttonIcon={<ChevronsRightLeft/>} />
                </>
            )}
        </div>
    );
}