'use client';
import AssetButton from './assetButton';

import { Asset } from './weeMaker';

interface assetCarouselProps {
    assetList: Asset[];
}

export default function AssetCarousel( { assetList } : assetCarouselProps){
    // console.log(assetList);
    return(
        <div className="flex space-x-4 overflow-y-scroll p-2 w-full h-2/3 bg-white/50 rounded-3xl">
            <div className="flex flex-wrap justify-center items-center">
                {/* Our asset viewer and selector */}
                {assetList.map((asset) => 
                    <AssetButton
                        key={asset.displayName}
                        assetName={asset.displayName}
                        assetNode={asset.nodeName}
                        assetCategory={asset.group}
                        assetImage={"/textures/" + asset.group + "/" + asset.displayName + ".png"}
                        assetOffset={asset.offset}
                    />
                    )}
            </div>
        </div>

    );
}