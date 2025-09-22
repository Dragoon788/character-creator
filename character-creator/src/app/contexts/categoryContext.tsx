'use client';

import { createContext, ReactNode, useContext, useState, Dispatch } from 'react';

interface CategoryContextProviderProps{
    children: ReactNode;
}

interface CategoryContextType {
    category: string;
    setCategory: Dispatch<any>;
    categoryBounds: [number,number];
    setCategoryBounds: Dispatch<any>;
}

const CategoryContext = createContext<CategoryContextType>({
    category: "Hair",
    setCategory: () => {},
    categoryBounds: [1,5],
    setCategoryBounds: () => {},
});

export const useCategoryContext = () => useContext(CategoryContext);

export default function CategoryContextProvider({
    children,
}: CategoryContextProviderProps){
    const [category, setCategory] = useState("Head")
    const [categoryBounds, setCategoryBounds] = useState<[number, number]>([1,5])

    return(
        <CategoryContext.Provider value ={{ category, setCategory, categoryBounds, setCategoryBounds}}>
            {children}
        </CategoryContext.Provider>
    );
}