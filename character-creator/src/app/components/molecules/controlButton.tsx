'use client';
import { useModelContext, defaultModel } from "../../contexts/modelContext";

interface controllerProps {
    // Prop for handling the position of the movement passed
    increment: { x: number; y: number };
    categoryName: string;
    buttonIcon: React.ReactNode;
    // bound: number;
}

export default function ControlButton( { increment, categoryName, buttonIcon } : controllerProps){
    // Faical Positions and setter functions
    const { eyePosition, setEyePosition, mouthPosition, setMouthPosition, nosePosition, setNosePosition} = useModelContext();

    // Helper function for moving the different components facial textures
    const movePosition = () => {
        let maxX = defaultModel.eyePosition.x + 0.10;
        let minX = defaultModel.eyePosition.x - 0.1;
        let maxY = defaultModel.eyePosition.y + 0.1;
        let minY = defaultModel.eyePosition.y - 0.1;
        
        if (categoryName == "Eyes"){
            const newPosition : { x:number; y:number} = {x: Math.min(Math.max(eyePosition.x + increment.x, minX), maxX), y: (Math.min(Math.max(eyePosition.y + increment.y, minY), maxY))};
            setEyePosition(newPosition);
        }
        else if (categoryName == "Mouth"){
            maxY = defaultModel.mouthPosition.y + 0.1;
            minY = defaultModel.mouthPosition.y - 0.1;
            const newPosition : { x:number; y:number} = {x: mouthPosition.x, y: (Math.min(Math.max(mouthPosition.y + increment.y, minY), maxY))};
            setMouthPosition (newPosition);
        }
        else if (categoryName == "Nose"){
            maxY = defaultModel.nosePosition.y + 0.1;
            minY = defaultModel.nosePosition.y - 0.1;
            const newPosition : { x:number; y:number} = {x: nosePosition.x, y: (Math.min(Math.max(nosePosition.y + increment.y, minY), maxY))};
            setNosePosition(newPosition);
        }
        else{
            console.error("Error setting new Position");
        }
    }


    return(
        <button 
            className="flex items-center justify-center w-1/8 aspect-square rounded-xl shadow-lg m-2 bg-sky-950/50 hover:bg-blue-950"
            type="button" 
            onClick={() => {
                // console.log(categoryName);
                movePosition();
            }}
        >
            {/* <img className="w-full h-full items-center" src={categoryImage} alt={categoryImage}/> */}
            {buttonIcon}
        </button>

    );
}