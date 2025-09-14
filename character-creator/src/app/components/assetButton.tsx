'use client';
import { useModelContext } from '@/app/contexts/modelContext';

interface assetButtonProps{
    assetName:string;
    assetNode?: string | null;
    assetCategory: string;
    assetImage: string;
    assetOffset?: [number, number] | null;
}

export default function AssetButton({
    assetName,
    assetNode,
    assetCategory,
    assetImage,
    assetOffset,
}: assetButtonProps){
    const { setHeadNode, setHairNode, setNoseNode, setEyeOffset, setMouthOffset, currAsset, setCurrAsset, setBodyNode} = useModelContext();

    const setters: Record<string, (val?:string | [number, number] | null) => void> = {
        Head: setHeadNode,
        Hair: setHairNode,
        Body: setBodyNode,
        Nose: setNoseNode,
        Eyes: setEyeOffset,
        Mouth: setMouthOffset,
    }
    const onSelectAsset = () =>{
        const setter = setters[assetCategory];
        console.log(assetName);
        if (assetCategory == "Eyes" || assetCategory == "Mouth"){
            setter(assetOffset);
            setCurrAsset(assetName)
            return;
        }
        setter(assetNode);
        setCurrAsset(assetName);
    }
    return(
        <div className={
            assetName === currAsset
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