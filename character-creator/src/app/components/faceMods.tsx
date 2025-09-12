'use client';
import { useState, useEffect } from 'react';
import { getDocs, query, collection, where } from "firebase/firestore";
import { db } from '../../../firebase/clientApp';

import AssetCarousel from './assetCarousel';
import CategoryButton from './categoryButton';
import { useCategoryContext } from '@/app/contexts/categoryContext';

interface Asset{
    displayName: string;
    group: string;
    nodeName: string;
    offset?: [number, number] | null;
}

// interface faceModsProps {

// }

export default function FaceMods(){
    const [assetList, setAssetList] = useState<Asset[]>([]);
    const { category } = useCategoryContext();
    const assetsRef = collection(db, "CustomizationAssets")



    const retrieveAssets = async () => {
        const q = query(assetsRef, where("group", "==", category));
        const assetsDocs = await getDocs(q);
        const assets = assetsDocs.docs.map(d => d.data() as Asset);
        console.log("Docs:", assets);
        setAssetList(assets);
    };
    useEffect(() => {
        retrieveAssets();
    }, [category]);
    return(
        <div className="flex flex-wrap justify-center items-center w-[550px] h-[650px] bg-red-500">
            <CategoryButton categoryName={"Hair"} categoryImage={"AHHAAHAH FAKE LINK!!"}/>
            <CategoryButton categoryName={"Head"} categoryImage={"AHHAAHAH FAKE LINK!!"}/>
            <CategoryButton categoryName={"Nose"} categoryImage={"AHHAAHAH FAKE LINK!!"}/>
            <AssetCarousel assetList= {assetList}/>
        </div>
    );
}