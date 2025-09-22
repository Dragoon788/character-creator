'use client';
import { useState } from 'react'
import { useModelContext, currAssets } from '@/app/contexts/modelContext';
import useSound from 'use-sound';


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
    const [playSelect, { sound: selectSound }] = useSound('/sounds/AssetSelect1.wav', {
        volume: 0.50,
    });
    const [playSelect2] = useSound('/sounds/AssetSelect2.wav', {
        volume: 0.50,
    });
    const [playHover] = useSound('/sounds/HoverColor.wav', {
        volume: 0.25,
    })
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

    const playSelectHelper = () => {
        // Play first sound
        playSelect();

        // When it finishes, play the second
        selectSound?.once('end', () => {
            setTimeout(() => {
                playSelect2();
            }, 250)
        });
    }
    // Helper function to handle setting current asset functionality
    const onSelectAsset = () =>{
        const setter = setters[assetCategory];
        console.log(assetName);

        if (setter){
            playSelectHelper();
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
            ? "w-1/6 aspect-square rounded overflow-hidden shadow-lg m-3 mb-5 bg-violet-300/60 border-6 border-blue-500 transition-transform duration-200 ease-in-out hover:scale-110"
            : "w-1/6 aspect-square rounded overflow-hidden shadow-lg m-3 mb-5 bg-violet-300/60 border-6 border-gray-900 transition-transform duration-200 ease-in-out hover:scale-110"
        }>
            <button 
                type="button" 
                onClick={() => onSelectAsset()}
                onMouseEnter={ () => playHover ()}
            >
                <img className="w-full h-full items-center" src={assetImage} alt={assetName}/>
            </button>
        </div>
    );
}