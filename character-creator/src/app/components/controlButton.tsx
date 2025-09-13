'use client';
import { useModelContext, EyePosition } from "../contexts/modelContext";

interface controllerProps {
    // colorList: Color[];
    isPositive?: boolean;
    isX?: boolean;
    category: string;
    buttonIcon: string;
}

export default function ControlButton( { isPositive, isX, category, buttonIcon } : controllerProps){
    // console.log(assetList);
    const { eyePosition, setEyePosition, mouthPosition, setMouthPosition} = useModelContext();

    const moveEye = () =>{
        if (isX && isPositive){
            const max = Math.min(0.17, eyePosition.x + 0.01);
            setEyePosition ((prev: EyePosition) => ({...prev, ["x"]: max}));
        }
        else if (isX && !isPositive){
            const min = Math.max(0.10, eyePosition.x - 0.01);
            setEyePosition ((prev: EyePosition) => ({...prev, ["x"]: min}));
        }
        else if (!isX && isPositive){
            const max = Math.min(0.07, eyePosition.y + 0.01);
            setEyePosition ((prev: EyePosition) => ({...prev, ["y"]: max}));
        }
        else{
            const min = Math.max(0, eyePosition.y - 0.01);
            setEyePosition ((prev: EyePosition) => ({...prev, ["y"]: min}));
        }
    }

    const moveMouth = () => {
        if (isPositive){
            const max = Math.min(0, mouthPosition + 0.01);
            setMouthPosition(max);
        }
        else{
            const min = Math.max(-0.25, mouthPosition - 0.01);
            setMouthPosition(min);
        }
    }

    const setters: Record<string, (val?:string) => void> = {
        "Eyes": moveEye,
        "Mouth": moveMouth,
    }

    const onIncrement = () =>{
        const setter = setters[category];
        setter();
    }

    return(
        <div className="flex flex-wrap justify-center items-center w-[550px] h-[100px] bg-blue-500">
            <button 
                className="text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-2.5 py-2.5 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                type="button" 
                onClick={() => {
                    onIncrement();
                }}
            >
                {/* <img className="w-full h-full items-center" src={categoryImage} alt={categoryImage}/> */}
                "{buttonIcon}"
            </button>
        </div>

    );
}