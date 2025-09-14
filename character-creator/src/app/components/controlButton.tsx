'use client';
import { useModelContext } from "../contexts/modelContext";

interface controllerProps {
    // colorList: Color[];
    isPositive?: boolean;
    isX?: boolean;
    category: string;
    buttonIcon: string;
}

export default function ControlButton( { isPositive, isX, category, buttonIcon } : controllerProps){
    // console.log(assetList);
    const { eyePosition, setEyePosition, mouthPosition, setMouthPosition, nosePosition, setNosePosition} = useModelContext();

    const moveEye = () =>{
        if (isX && isPositive){
            const max = Math.min(0.17, eyePosition[0] + 0.01);
            setEyePosition ((prev: [number,number]) => ({...prev, [0]: max}));
        }
        else if (isX && !isPositive){
            const min = Math.max(0.10, eyePosition[0] - 0.01);
            setEyePosition ((prev: [number,number]) => ({...prev, [0]: min}));
        }
        else if (!isX && isPositive){
            const max = Math.min(0.07, eyePosition[1] + 0.01);
            setEyePosition ((prev: [number,number]) => ({...prev, [1]: max}));
        }
        else{
            const min = Math.max(0, eyePosition[1] - 0.01);
            setEyePosition ((prev: [number,number]) => ({...prev, [1]: min}));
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

    // Maybe fix later, am just duplicating for now:

    const moveNose = () => {
        if (isPositive){
            const max = Math.min(0.05, nosePosition + 0.01);
            setNosePosition(max);
        }
        else{
            const min = Math.max(-0.05, nosePosition - 0.01);
            setNosePosition(min);
        }
    }

    const setters: Record<string, (val?:string) => void> = {
        "Eyes": moveEye,
        "Mouth": moveMouth,
        "Nose": moveNose,
    }

    const onIncrement = () =>{
        const setter = setters[category];
        setter();
    }

    return(
        <div className="flex flex-wrap justify-center items-center">
            <button 
                className="w-15 h-15 rounded-xl shadow-lg m-2 hover:bg-blue-800"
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