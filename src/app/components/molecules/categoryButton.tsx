import { useCategoryContext } from '@/app/contexts/categoryContext';
import useSound from 'use-sound';

interface categoryButtonProps{
    categoryName: string;
    categoryImage: string;
}

export default function CategoryButton({
    categoryName,
    categoryImage
}: categoryButtonProps){
    const { category, setCategory} = useCategoryContext();
    const [playSelect, { sound: selectSound }] = useSound("/sounds/SelectCategory.wav", { volume: 0.50 })
    const [playHover] = useSound("/sounds/SelectCategory.wav", { volume: 0.50 })

    const onSelectCategory = () =>{
        playSelect();
        selectSound?.once('end', () => {
            setTimeout(() => {
                playSelect();
            }, 100)
        });
        setCategory(categoryName);
    }
    return(
        <div className={
            categoryName === category
            ? "w-10 lg:w-12 xl:w-1/10 aspect-square rounded overflow-hidden shadow-lg m-1.5 xl:m-3 border-3 border-blue-500 bg-blue-500"
            : "w-10 lg:w-12 xl:w-1/10 aspect-square rounded overflow-hidden shadow-lg m-1.5 xl:m-3 bg-sky-950 border-6 border-gray-900"
        }>
            <button 
                type="button" 
                onClick={() => onSelectCategory()}
            >
                {/* <img className="w-full h-full items-center" src={categoryImage} alt={categoryImage}/> */}
                <img className="w-full h-full items-center" src={categoryImage} alt={categoryName}/>
            </button>
        </div>
    );
}