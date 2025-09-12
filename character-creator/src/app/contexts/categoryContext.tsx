'use client';

import { createContext, ReactNode, useContext, useState, Dispatch } from 'react';

interface CategoryContextProviderProps{
    children: ReactNode;
}

interface CategoryContextType {
    category: string;
    setCategory: Dispatch<any>;
}

const CategoryContext = createContext<CategoryContextType>({
    category: "Hair",
    setCategory: () => {},
});

export const useCategoryContext = () => useContext(CategoryContext);

export default function CategoryContextProvider({
    children,
}: CategoryContextProviderProps){
    const [category, setCategory] = useState("Head")

    return(
        <CategoryContext.Provider value ={{ category, setCategory }}>
            {children}
        </CategoryContext.Provider>
    );
}