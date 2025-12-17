'use client';
import AssetCarousel from './organisms/assetCarousel';
import CategoryCarousel from './organisms/categoryCarousel';
import DialogueBox from './dialogueBox';

import { Category, Asset } from './weeMaker';

interface faceModsProps {
    // data retrieved from database being prop drilled
    categoryList: Category[];
    assetList: Asset[];
}

export default function FaceMods({categoryList, assetList} : faceModsProps){
    return(
        <div className="flex flex-wrap justify-center w-full md:w-1/2 h-full md:h-5/4 mr-7">
            {/* Component for viewing/selecting through categories */}
            <CategoryCarousel categoryList={categoryList}/>

            {/* Component for viewing/selecting different assets */}
            <AssetCarousel assetList= {assetList}/>

            {/* Component for submitting model functionality */}
            <DialogueBox/>
        </div>
    );
}