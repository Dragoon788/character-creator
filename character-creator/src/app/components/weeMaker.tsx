'use client';
import {useState, useEffect, useMemo} from 'react';

import { getDocs, query, collection, where, addDoc, orderBy} from "firebase/firestore";
import { db } from '../../../firebase/clientApp';

import { useCategoryContext } from '@/app/contexts/categoryContext';

import FaceMods from './weeModel/faceMods';
import ModelContainer from './weeModel/modelContainer';
import MouseMove from './trackMouse';

// 
// DEFINING OUR DATA TYPES FOR IMPORTS FROM FIREBASE
// 
export interface Asset{
    displayName: string;
    group: string;
    nodeName: string;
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
    const [allAssets, setAllAssets] = useState<Asset[]>([]);
    const [assetList, setAssetList] = useState<Asset[]>([]);
    const [allCategories, setAllCategories] = useState<Category[]>([]);
    const [categoryList, setCategoryList] = useState<Category[]>([]);
    const [allColors, setAllColors] = useState<ColorType[]>([]);
    const [colorList, setColorList] = useState<string[]>([]);
    
    const assetsRef = collection(db, "CustomizationAssets");
    const categoriesRef = collection(db, "CustomizationGroups");
    const colorsRef = collection(db, "CustomizationColors");

    // RETRIEVING INFO FROM FIRESTORE DB
    const retrieveAssets = async () => {
        const q = query(assetsRef, orderBy('nodeName', 'asc'));
        const assetsDocs = await getDocs(q);
        const assets = assetsDocs.docs.map(d => d.data() as Asset);
        setAllAssets(assets);
        setAssetList(assets.filter((asset) => asset.group === category));
    };
    const retrieveCategories = async () =>{
        const q = query (categoriesRef, orderBy('Position', 'asc'));
        const categoryDocs = await getDocs(q);
        const categories = categoryDocs.docs.map(d => d.data() as Category)
        setAllCategories(categories);
        setCategoryList(categories.filter((category) => category.Position >= categoryBounds[0] && category.Position <= categoryBounds[1]));
    }
    const retrieveColors = async () =>{
        const q = query (colorsRef);
        const colorDocs = await getDocs(q);
        const colors = colorDocs.docs.map(d => d.data() as ColorType);
        setAllColors(colors);
        setColorList(colors.filter((color) => color.group === category)[0].colorList);
    }

    useMemo(()=>{
        retrieveAssets();
        retrieveCategories();
        retrieveColors();
    }, [])

    // Retrieve Assets and Colors anytime category changes
    useEffect(() => {
        setAssetList(allAssets.filter((asset) => asset.group === category));
        const actualColorList = allColors.filter((color) => color.group === category)[0];
        if (actualColorList){
            setColorList(actualColorList.colorList);
        }
    }, [category]);

    // Retrieve new Categories only when our category bounds change (because of our button to click through categories)
    useEffect(() => {
        setCategoryList(allCategories.filter((category) => category.Position >= categoryBounds[0] && category.Position <= categoryBounds[1]));
    }, [categoryBounds])

    // COMMENTED OUT FUNCTIONALITY FOR QUICKLY UPDATING FIRESTORE DB
    // useEffect(() => {
    //     const writeData = async () => {
    //         // Loop from 0 to 12 inclusive
    //         for (let i = 0; i < 36; i++) {
            
    //         // 1. Convert number to string
    //         // 2. Pad start with '0' until length is 3
    //         // Result: 1 -> "001", 10 -> "010", 100 -> "100"
    //         const suffix = i.toString().padStart(3, '0');

    //         const newDoc = {
    //             displayName: "Mouth " + i,
    //             group: "Mouth",
    //             // Result: "head000", "head001", ... "head012"
    //             nodeName: "mouth" + suffix 
    //         }
            
    //         await addDoc(assetsRef, newDoc);
    //         }
    //     };
    //     writeData();
    // }, []);

    console.log(allAssets);
    console.log(allCategories);

  return (
    <div className="flex h-3/4 w-3/4 items-center justify-around border-20 border-white/90 bg-gradient-to-t from-violet-300 to-violet-100">
        {/* <MouseMove offset={{x: -20, y: 20}}/> */}
        {/* <ModelContainer colorList={colorList}/>  */}
        <FaceMods categoryList={categoryList} assetList={assetList}/>
    </div>
  );
}