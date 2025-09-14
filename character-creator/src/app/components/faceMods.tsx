'use client';
import { useState, useEffect } from 'react';
import { getDocs, query, collection, where, orderBy, startAfter, limit } from "firebase/firestore";
import { db } from '../../../firebase/clientApp';

import AssetCarousel from './assetCarousel';
import CategoryCarousel from './categoryCarousel';
import DialogueBox from './dialogueBox';
import ColorSelector from './colorSelector';
import Controls from './controls';
import { useCategoryContext } from '@/app/contexts/categoryContext';
import { useColorContext } from '../contexts/colorContext';

export interface Asset{
    displayName: string;
    group: string;
    nodeName: string;
    offset?: [number, number] | null;
}

export interface Category{
    Name: string;
    Position: number;
    categoryImage: string;
}

export interface ColorType{
    colorName: string;
    group: string;
}

// interface faceModsProps {

// }

export default function FaceMods(){
    const { category, categoryBounds } = useCategoryContext();
    const { setColorList } = useColorContext();
    const [assetList, setAssetList] = useState<Asset[]>([]);
    const [categoryList, setCategoryList] = useState<Category[]>([]);
    // const [colorList, setColorList] = useState<ColorType[]>([]);
    
    // const [assetPage, setAssetPage] = useState(0);
    
    const assetsRef = collection(db, "CustomizationAssets");
    const categoriesRef = collection(db, "CustomizationGroups");
    const colorsRef = collection(db, "CustomizationColors");

    const retrieveAssets = async () => {
        const q = query(assetsRef, where("group", "==", category));
        const assetsDocs = await getDocs(q);
        const assets = assetsDocs.docs.map(d => d.data() as Asset);
        // console.log("Asset Docs:", assets);
        setAssetList(assets);
    };
    const retrieveCategories = async () =>{
        const q = query (categoriesRef, where ("Position", ">=", categoryBounds[0]), where("Position", "<=", categoryBounds[1]));
        const categoryDocs = await getDocs(q);
        const categories = categoryDocs.docs.map(d => d.data() as Category)
        // console.log("Category Docs: ", categories);
        setCategoryList(categories);
    }
    const retrieveColors = async () =>{
        const q = query (colorsRef, where ("group", "==", category));
        const colorDocs = await getDocs(q);
        const colors = colorDocs.docs.map(d => d.data() as ColorType)
        // console.log("Category Docs: ", categories);
        setColorList(colors);
    }
    useEffect(() => {
        retrieveAssets();
        retrieveCategories();
        retrieveColors();
    }, [category, categoryBounds]);

    return(
        <div className="flex flex-wrap justify-center w-1/2 h-5/4 bg-red-500 mr-7">
            <CategoryCarousel categoryList={categoryList}/>
            <AssetCarousel assetList= {assetList}/>
            <DialogueBox/>
        </div>
    );
}