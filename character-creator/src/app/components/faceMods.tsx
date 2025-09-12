'use client';
import { useState, useEffect } from 'react';
import { getDocs, query, collection, where } from "firebase/firestore";
import { db } from '../../../firebase/clientApp'

import AssetCarousel from './assetCarousel'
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
        const q = query(assetsRef, where("group", "==", "CustomizationGroups/Head/"));
        const assetsDocs = await getDocs(q);
        const assets = assetsDocs.docs.map(d => d.data() as Asset);
        console.log("Docs:", assets);
        setAssetList(assets);
    };
    useEffect(() => {
        retrieveAssets();
    }, []);
    return(
        <div className="flex flex-wrap justify-center items-center w-[550px] h-[650px] bg-red-500">
            <AssetCarousel assetList= {assetList}/>
        </div>
    );
}