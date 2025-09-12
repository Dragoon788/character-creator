import { useState, useEffect } from 'react';
import { db } from '../../../firebase/clientApp'
import { collection, getDocs } from 'firebase/firestore'

const customizationGroups = collection(db, "CustomizationGroups");

export const Test = async () =>{
    try{
        const dbData = await getDocs(customizationGroups);
        return dbData;
    }
    catch(err){
        console.error(err);
        throw err;
    }
}