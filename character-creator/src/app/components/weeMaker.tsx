'use client';
import {useState, useEffect} from 'react';

import { getDocs, query, collection, where} from "firebase/firestore";
import { db } from '../../../firebase/clientApp';

import { useCategoryContext } from '@/app/contexts/categoryContext';

import FaceMods from './faceMods';
import ModelContainer from './modelContainer';

// 
// DEFINING OUR DATA TYPES FOR IMPORTS FROM FIREBASE
// 
export interface Asset{
    displayName: string;
    group: string;
    nodeName: string;
    offset?: {xOffset: number; yOffset: number} | null;
}

export interface Category{
    Name: string;
    Position: number;
    categoryImage: string;
}

interface ColorType{
    colorList: string[];
    group: string;
}

// 
// COMPONENT TO HOLD AND ORGANIZE OUR ENTIRE WEE MAKER COMPONENTS
// 
export default function WeeMaker() {
  // const [isEditorOpen, setIsEditorOpen] = useState(false);
    const { category, categoryBounds } = useCategoryContext();
    const [assetList, setAssetList] = useState<Asset[]>([]);
    const [categoryList, setCategoryList] = useState<Category[]>([]);
    const [colorList, setColorList] = useState<string[]>([]);
    
    const assetsRef = collection(db, "CustomizationAssets");
    const categoriesRef = collection(db, "CustomizationGroups");
    const colorsRef = collection(db, "CustomizationColors");

    // RETRIEVING INFO FROM FIRESTORE DB
    const retrieveAssets = async () => {
        const q = query(assetsRef, where("group", "==", category));
        const assetsDocs = await getDocs(q);
        const assets = assetsDocs.docs.map(d => d.data() as Asset);
        setAssetList(assets);
    };
    const retrieveCategories = async () =>{
        const q = query (categoriesRef, where ("Position", ">=", categoryBounds[0]), where("Position", "<=", categoryBounds[1]));
        const categoryDocs = await getDocs(q);
        const categories = categoryDocs.docs.map(d => d.data() as Category)
        setCategoryList(categories);
    }
    const retrieveColors = async () =>{
        const q = query (colorsRef, where ("group", "==", category));
        const colorDocs = await getDocs(q);
        const colors = colorDocs.docs.map(d => d.data() as ColorType)
        if (colors[0]){
            setColorList(colors[0].colorList);
        }
    }

    // Retrieve Assets and Colors anytime category changes
    useEffect(() => {
        retrieveAssets();
        retrieveColors();
    }, [category]);

    // Retrieve new Categories only when our category bounds change (because of our button to click through categories)
    // Maybe better solution than fetching each time we click our arrow.
    useEffect(() => {
        retrieveCategories();
    }, [categoryBounds])

  return (
    <div className="flex h-3/4 w-3/4 items-center justify-around border-5 border-black bg-slate-600 rounded-3xl">
        <ModelContainer colorList={colorList}/> 
        <FaceMods categoryList={categoryList} assetList={assetList}/>
    </div>
  );
}