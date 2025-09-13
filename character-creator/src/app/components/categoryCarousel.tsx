'use client';
import CategoryButton from './categoryButton';
import OrderButton from './incrementOrder';

import { Category } from './faceMods';

interface categoryCarouselProps {
    categoryList: Category[];
}

export default function CategoryCarousel( { categoryList } : categoryCarouselProps){
    // console.log(categoryList);
    
    return(
        <div className="flex flex-wrap justify-center items-center w-[550px] h-[100px] bg-blue-500">
            <OrderButton isPositive={false} buttonIcon={"<"}/>
            {categoryList.map((category) => 
                <CategoryButton
                    key={category.Name}
                    categoryName ={category.Name}
                    categoryImage={category.categoryImage}
                />
            )}
            <OrderButton isPositive={true} buttonIcon={">"}/>
            {/* <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/> */}
            {/* <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/>
            <AssetButton assetName={"Fluffy Hair!"} assetNode={"Hair55"} assetCategory={"Hair"} assetImage={"Hair1.png"}/> */}
        </div>
    );
}