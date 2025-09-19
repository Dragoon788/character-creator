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
        // console.log("min,max: ", [min,max])

        if (isPositive){
            if (max < 6){
                setCategoryBounds([min+1, max+1]);
                return;
            }
        }
        else{
            if(min > 1){
                setCategoryBounds([min-1,max-1]);
                return;
            }
        }
        setCategoryBounds([min,max])};

    return(
        <div>
            <button 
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