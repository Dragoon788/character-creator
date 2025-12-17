// 'use client';

// import { useMemo, useState, Suspense} from 'react';
// import { getDocs, collection,} from "firebase/firestore";
// import { db } from '../../../firebase/clientApp';
// import { Canvas, useThree } from "@react-three/fiber";
// import { OrbitControls, View } from "@react-three/drei";

// import { useModelContext, Model } from '@/app/contexts/modelContext';
// import { useColorContext, Color } from '@/app/contexts/colorContext';
// // import Character from '@/app/components/weeModel/characterModel';
// import Avatar from '@/app/components/weeModel/Avatar';

// export default function WeeViewer(){
//     const [weeModels, setWeeModels] = useState<{model: Model; color: Color}[]>([]);
//     const archiveRef = collection(db, "ModelArchive");

//     const retrieveModels = async () => {
//         const modelDocs = await getDocs(archiveRef);
//         const models = modelDocs.docs.map(doc => doc.data() as { model: Model; color: Color});
//         setWeeModels(models);
//         console.log(models);
//     }

//     useMemo(()=> {
//         retrieveModels();
//     }, []);

//     return(
//         <div className="flex items-center justify-start w-full h-full bg-gradient-to-t from-violet-300 to-violet-100 rounded-3xl">

//         <Canvas camera= {{position: [0, 1.4, 1]}}>
//             {/* Camera Controls */}
//             <OrbitControls target={[0, 1.4, 0]}/>
//             {/* Lighting */}
//             <ambientLight />
//             <directionalLight position={[10, 10, 5]} />
//             {weeModels.map((m, i) => (
//                 <group position={[i,0,0]}>
//                     <Suspense>
//                         <Avatar key={i} model={m.model} color={m.color}/>
//                     </Suspense>
//                 </group>
//             ))}
//         </Canvas>  

//         </div>
//     );
// }