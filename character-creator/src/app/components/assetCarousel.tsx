'use client';
import AssetButton from './assetButton';

import { Asset } from './faceMods';

interface assetCarouselProps {
    assetList: Asset[];
}

export default function AssetCarousel( { assetList } : assetCarouselProps){
    // console.log(assetList);
    return(
        <div className="flex space-x-4 overflow-y-scroll p-2 w-full h-2/3 bg-red-200">
            <div className="flex flex-wrap justify-center items-center bg-red-200">
                {assetList.map((asset) => 
                    <AssetButton
                        key={asset.displayName}
                        assetName={asset.displayName}
                        assetNode={asset.nodeName}
                        assetCategory={asset.group}
                        assetImage={"Hair1.png"}
                        assetOffset={asset.offset}
                    />
                    )}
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
        </div>

    );
}