'use client';
import { useModelContext } from '@/app/contexts/modelContext';

interface assetButtonProps{
    assetName:string;
    assetNode?: string | null;
    assetCategory: string;
    assetImage: string;
    assetOffset?: string | null;
}

export default function AssetButton({
    assetName,
    assetNode,
    assetCategory,
    assetImage,
    assetOffset,
}: assetButtonProps){
    const { setHeadNode, setHairNode, setNoseNode, setEyeOffset, setMouthOffset} = useModelContext();

    const setters: Record<string, (val?:string | null) => void> = {
        Head: setHeadNode,
        Hair: setHairNode,
        Nose: setNoseNode,
        Eyes: setEyeOffset,
        Mouth: setMouthOffset,
    }
    const onSelectAsset = () =>{
        const setter = setters[assetCategory];
        setter(assetNode);
    }
    return(
        <div className="w-25 h-25 rounded overflow-hidden shadow-lg m-3 mt-0 border-2 border-black">
            <button 
                type="button" 
                onClick={() => onSelectAsset()}
            >
                <img className="w-full h-full items-center" src={assetImage} alt={assetImage}/>
            </button>
        </div>
    );
}