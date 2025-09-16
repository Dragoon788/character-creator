import { useColorContext } from '../contexts/colorContext'
import { useCategoryContext } from '../contexts/categoryContext';

import ThreeScene from './threeScene';
import ColorSelector from './colorSelector';
import Controls from './controls';

export default function ModelContainer() {
    const { colorList } = useColorContext();
    const { category } = useCategoryContext();
    console.log(colorList)

    return (
        <div className="relative w-2/5 h-full bg-blue-300 rounded-3xl">
            {["Head", "Hair", "Body"].includes(category) && (
                <ColorSelector colorList={colorList} />
            )}
    
            {["Eyes", "Mouth", "Nose"].includes(category) && (
                <Controls category={category} />
            )}
            <ThreeScene/>
        </div>
    );
}