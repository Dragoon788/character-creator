import { useCategoryContext } from '@/app/contexts/categoryContext';

interface categoryButtonProps{
    categoryName: string;
    categoryImage: string;
}

export default function CategoryButton({
    categoryName,
    categoryImage
}: categoryButtonProps){
    const { category, setCategory} = useCategoryContext();

    const onSelectCategory = () =>{
        console.log("Current Category: ", categoryName)
        setCategory(categoryName);
    }
    return(
        <div className="w-25 h-25 rounded overflow-hidden shadow-lg m-3 mt-0 border-2 border-black">
            <button 
                type="button" 
                onClick={() => onSelectCategory()}
            >
                {/* <img className="w-full h-full items-center" src={categoryImage} alt={categoryImage}/> */}
                {categoryName}
            </button>
        </div>
    );
}