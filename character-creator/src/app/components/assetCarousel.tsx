'use client';
import { getDocs } from 'firebase/firestore';
import AssetButton from './assetButton'


interface Asset{
    displayName: string;
    group: string;
    nodeName: string;
    offset?: [number, number] | null;
}

interface assetCarouselProps {
    assetList: Asset[];
}

export default function AssetCarousel( { assetList } : assetCarouselProps){
    console.log(assetList);
    return(
        <div className="flex flex-wrap justify-center items-center w-[550px] h-[400px] bg-red-200">
            {assetList.map((asset) => 
                <AssetButton
                    key={asset.nodeName}
                    assetName={"Short Head!"}
                    assetNode={asset.nodeName}
                    assetCategory={"Head"}
                    assetImage={"Hair1.png"}
                />
                )};
            {/* <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/> */}
            {/* <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/> */}
        </div>
    );
}