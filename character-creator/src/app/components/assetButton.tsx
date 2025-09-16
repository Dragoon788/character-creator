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
    const { eyeOffset, eyePosition, setHeadNode, setHairNode, setNoseNode, setEyeOffset, setMouthOffset, currAssets, setCurrAssets, setBodyNode} = useModelContext();

    const setters: Record<string, (val?:string | {xOffset: number; yOffset: number} | null) => void> = {
        Head: setHeadNode,
        Hair: setHairNode,
        Body: setBodyNode,
        Nose: setNoseNode,
        Eyes: setEyeOffset,
        Mouth: setMouthOffset,
    }
    const onSelectAsset = () =>{
        const setter = setters[assetCategory];
        // console.log(currAssets);
        if (assetCategory == "Eyes" || assetCategory == "Mouth"){
            setter(assetOffset);
            // console.log(eyeOffset);
            // console.log(eyePosition);

            setCurrAssets((prev: currAssets) => ({ ...prev, [assetCategory]: assetName }))
            return;
        }
        if (setter){
            setter(assetNode);
            setCurrAssets((prev: currAssets) => ({ ...prev, [assetCategory]: assetName }));
        }
    }
    return(
        <div className={
            assetName === currAssets[assetCategory]
            ? "w-25 h-25 rounded overflow-hidden shadow-lg m-3 mb-9 border-3 border-blue-500"
            : "w-25 h-25 rounded overflow-hidden shadow-lg m-3 mb-10"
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