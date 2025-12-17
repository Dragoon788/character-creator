import { useCategoryContext } from '../../contexts/categoryContext';

import ThreeScene from './ThreeScene';
import ColorSelector from '../organisms/colorSelector';
import Controls from '../organisms/controls';

interface ModelContainerProps {
    // Names of colors for the current Category that we are prop drilling to colorSelector
    colorList: string[]
}

export default function ModelContainer( {colorList} : ModelContainerProps) {
    // Current Category
    const { category } = useCategoryContext();

    return (
        <div className="relative w-full md:w-2/5 h-full rounded-3xl">
            {/* Color Selector for picking the model colors that only appears for Head, Hair, and Body */}
            {["Head", "Hair", "Body"].includes(category) && (
                <ColorSelector colorList={colorList} />
            )}

            {/* Face controls that move the position of facial textures and only appears for Eyes, Mouth, and Nose */}
            {["Eyes", "Mouth", "Nose"].includes(category) && (
                <Controls category={category} />
            )}

            {/* Three.js scene containing all the lights and our model */}
            <ThreeScene/>
        </div>
    );
}