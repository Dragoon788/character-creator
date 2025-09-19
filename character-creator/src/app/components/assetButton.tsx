'use client';
import { useModelContext, currAssets } from '@/app/contexts/modelContext';

interface assetButtonProps{
    assetName:string;
    assetNode?: string | null;
    assetCategory: string;
    assetImage: string;
    assetOffset?: {xOffset: number; yOffset: number} | null;
}

export default function AssetButton({
    assetName,
    assetNode,
    assetCategory,
    assetImage,
    assetOffset,
}: assetButtonProps){

    // Setters for setting each asset without reloading the whole model
    // ** Nose refreshes the model which is weird and may need fixing
    const {setHeadNode, setHairNode, setNoseNode, setEyeOffset, setMouthOffset, currAssets, setCurrAssets, setBodyNode} = useModelContext();

    // Function to help us organize our code and map the assetCategory string to the right setter function
    const setters: Record<string, (val?:string | {xOffset: number; yOffset: number} | null) => void> = {
        Head: setHeadNode,
        Hair: setHairNode,
        Body: setBodyNode,
        Nose: setNoseNode,
        Eyes: setEyeOffset,
        Mouth: setMouthOffset,
    }
    // Helper function to handle setting current asset functionality
    const onSelectAsset = () =>{
        const setter = setters[assetCategory];
        console.log(assetName);

        if (setter){
            if (assetCategory == "Eyes" || assetCategory == "Mouth"){
                setter(assetOffset);
                setCurrAssets((prev: currAssets) => ({ ...prev, [assetCategory]: assetName }))
                return;
            }
            setter(assetNode);
            setCurrAssets((prev: currAssets) => ({ ...prev, [assetCategory]: assetName }));
        }
        else{
            console.error("Error setting current asset")
        }


    }
    return(
        <div className={
            assetName === currAssets[assetCategory]
            ? "w-1/5 aspect-square rounded overflow-hidden shadow-lg m-3 mb-5 border-3 border-blue-500"
            : "w-1/5 aspect-square rounded overflow-hidden shadow-lg m-3 mb-5"
        }>
            <button 
                type="button" 
                onClick={() => onSelectAsset()}
            >
                <img className="w-full h-full items-center" src={assetImage} alt={assetName}/>
            </button>
        </div>
    );
}