import React, { createContext, useContext, useState } from 'react'

type Category = {
  id: number
  name: string
}

type CategoryContextType = {
  categories: Category[]
  addCategory: (category: Category) => void
  deleteCategory: (id: number) => void
}

const CategoryContext = createContext<CategoryContextType | undefined>(
  undefined
)

export const useCategoryContext = (): CategoryContextType => {
  const context = useContext(CategoryContext)

  if (!context) {
    throw new Error('useCategoryContext must be used within a CategoryProvider')
  }

  return context
}

type CategoryProviderProps = {
  children: React.ReactNode
}

export const CategoryProvider: React.FC<CategoryProviderProps> = ({
  children,
}) => {
  const [categories, setCategories] = useState<Category[]>([])

  // adding categories
  const addCategory = (name: string) => {
    const newCategory = {
      id: categories.length + 1,
      name,
    }

    setCategories((previousCategory) => [...previousCategory, newCategory])
  }

  //   delete category
  const deleteCategory = (id: number) => {
    const updatedCategories = categories.filter(
      (category) => category.id !== id
    )

    setCategories(updatedCategories)
  }

  return (
    <CategoryContext.Provider
      // @ts-ignore
      value={{ categories, addCategory, deleteCategory }}
    >
      {children}
    </CategoryContext.Provider>
  )
}
