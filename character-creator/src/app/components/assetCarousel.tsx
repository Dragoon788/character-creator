'use client';
import AssetButton from './assetButton';

import { Asset } from './weeMaker';

interface assetCarouselProps {
    assetList: Asset[];
}

export default function AssetCarousel( { assetList } : assetCarouselProps){
    // console.log(assetList);
    return(
        <div className="flex space-x-4 overflow-y-scroll p-2 w-full h-2/3 justify-center bg-red-200">
            <div className="grid grid-cols-4 grid-rows-2">
                {/* Our asset viewer and selector */}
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
            </div>
        </div>

    );
}