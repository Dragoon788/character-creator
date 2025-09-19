'use client';
import CategoryButton from './categoryButton';
import OrderButton from './incrementOrder';

import { Category } from './weeMaker';

interface categoryCarouselProps {
    categoryList: Category[];
}

// Category Bounds feels a bit finnicky maybe fix

export default function CategoryCarousel( { categoryList } : categoryCarouselProps){
    return(
        <div className="flex flex-wrap justify-center items-center w-full h-1/6 bg-blue-500">
            {/* Category click through button */}
            <OrderButton isPositive={false} buttonIcon={"<"}/>

            {/* Our actual category selector */}
            {categoryList.map((category) => 
                <CategoryButton
                    key={category.Name}
                    categoryName ={category.Name}
                    categoryImage={"/textures/Categories/" + category.Name + ".png"}
                />
            )}

            {/* CategorY clickthrough button */}
            <OrderButton isPositive={true} buttonIcon={">"}/>
        </div>
    );
}