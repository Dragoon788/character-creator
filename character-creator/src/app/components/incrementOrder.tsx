import { useCategoryContext } from '@/app/contexts/categoryContext';

interface orderButtonProps{
    isPositive: boolean;
    buttonIcon: string;
}

export default function OrderButton( { isPositive, buttonIcon } : orderButtonProps){
    const { categoryBounds, setCategoryBounds } = useCategoryContext();

    const onIncrement = () =>{
        let min =  categoryBounds[0];
        let max = categoryBounds[1];

        if (isPositive){
            setCategoryBounds([Math.min(min+1, 4), Math.min(max+1,6)]);
            return;
        }
        else{
            setCategoryBounds([Math.max(min-1, 1),Math.max(max-1, 3)]);
            return;
        }
    };

    return(
        <div>
            <button 
                className="w-1/8 aspect-1/2 text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-2.5 py-2.5 text-center me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                type="button" 
                onClick={() => {
                    onIncrement();
                }}
            >
                {/* <img className="w-full h-full items-center" src={categoryImage} alt={categoryImage}/> */}
                {buttonIcon}
            </button>
        </div>
    );
}