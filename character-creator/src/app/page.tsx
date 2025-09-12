'use client';
import { useState, useEffect } from 'react';
import ThreeScene from './components/threeScene';
// import Test from '@/app/components/Test';
import { db } from "../../firebase/clientApp";
import { getDocs, collection } from "firebase/firestore";
import AssetButton from './components/assetButton';
import AssetCarousel from './components/assetCarousel';
import FaceMods from './components/faceMods'

export default function Home() {
  // const [customizationGroups, setCustomizationGroups] = useState([]);
  const customizationGroups = collection(db, "CustomizationGroups");

  // useEffect(() => {
  //   const test = async () => {
  //     try {
  //       const snap = await getDocs(collection(db, "CustomizationGroups"));
  //       console.log("Docs:", snap.docs.map(d => d.data()));
  //     } catch (e) {
  //       console.error("Firestore error:", e);
  //     }
  //   };
  //   test();
  // }, []);
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-slate-100">
      <div className="flex h-3/4 w-3/4 items-center justify-around border-5 border-black bg-slate-600 rounded-3xl">
        <ThreeScene />
        <FaceMods/>
        {/* <AssetCarousel/> */}
      </div>
      
    </ div>
  );
}
