import { useCategoryContext } from '@/app/contexts/categoryContext';

interface orderButtonProps{
    isPositive: boolean;
    buttonIcon: React.ReactNode;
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
                className="w-full text-white hover:bg-blue-500 bg-gray-500 rounded-lg hover:bg-gray-800"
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