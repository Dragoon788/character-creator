'use client';
import { useModelContext } from "../contexts/modelContext";

interface controllerProps {
    // Prop for handling the position of the movement passed
    increment: { x: number; y: number };
    categoryName: string;
    buttonIcon: string;
    // bound: number;
}

export default function ControlButton( { increment, categoryName, buttonIcon } : controllerProps){
    // Faical Positions and setter functions
    const { eyePosition, setEyePosition, mouthPosition, setMouthPosition, nosePosition, setNosePosition} = useModelContext();

    // Helper function for moving the different components facial textures
    const movePosition = () => {
        let maxX = 0.17;
        let minX = 0.1;
        let maxY = 0.07;
        let minY = -0.25;
        
        if (categoryName == "Eyes"){
            const newPosition : { x:number; y:number} = {x: Math.min(Math.max(eyePosition.x + increment.x, minX), maxX), y: (Math.min(Math.max(eyePosition.y + increment.y, minY), maxY))};
            setEyePosition(newPosition);
        }
        else if (categoryName == "Mouth"){
            maxY = 0;
            minY = -0.25;
            const newPosition : { x:number; y:number} = {x: mouthPosition.x, y: (Math.min(Math.max(mouthPosition.y + increment.y, minY), maxY))};
            setMouthPosition (newPosition);
        }
        else if (categoryName == "Nose"){
            maxY = 0.05;
            minY = -0.05;
            const newPosition : { x:number; y:number} = {x: nosePosition.x, y: (Math.min(Math.max(nosePosition.y + increment.y, minY), maxY))};
            setNosePosition(newPosition);
        }
        else{
            console.error("Error setting new Position");
        }
    }


    return(
        <div className="flex flex-wrap justify-center items-center">
            <button 
                className="w-5/6 h-full rounded-xl shadow-lg m-2 hover:bg-blue-800"
                type="button" 
                onClick={() => {
                    console.log(categoryName);
                    movePosition();
                }}
            >
                {/* <img className="w-full h-full items-center" src={categoryImage} alt={categoryImage}/> */}
                "{buttonIcon}"
            </button>
        </div>

    );
}