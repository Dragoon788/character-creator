'use client';
import {useState} from 'react';

import FaceMods from './components/faceMods';
import ModelContainer from './components/modelContainer';


export default function Home() {
  // const [isEditorOpen, setIsEditorOpen] = useState(false);
  return (
    <>
      <div className="flex h-screen w-screen items-center justify-center bg-slate-100">
        <div className="flex h-3/4 w-3/4 items-center justify-around border-5 border-black bg-slate-600 rounded-3xl">
          <ModelContainer/> 
          <FaceMods/>
        </div>
        
      </ div>
    </>

  );
}
