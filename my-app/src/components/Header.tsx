import { Link } from '@tanstack/react-router'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from './ui/sheet'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { useCategoryContext } from '@/lib/store'
import { useState } from 'react'

export default function Header() {
  const { addCategory, categories, deleteCategory } = useCategoryContext()
  const [categoryName, setCategoryName] = useState<string>('')
  const [error, setError] = useState<string>('')

  const handleAddCategory = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (categoryName.trim() === '') {
      setError('Category name cannot be empty')

      return
    }

    // @ts-ignore
    addCategory(categoryName)
    setCategoryName('')
    setError('')
  }

  return (
    <header className="w-full h-16 bg-gray-950 text-white flex items-center justify-between px-4">
      <h1 className="text-2xl font-bold text-white">LOGO</h1>
      <nav className="flex flex-row">
        <div className="px-2 font-bold flex items-center gap-x-8">
          <Link to="/">Home</Link>
          {/* <Link to="/project">Project</Link>
          <Link to="/category">Category</Link> */}

          <Sheet>
            <SheetTrigger>Category</SheetTrigger>

            <SheetContent className="p-4">
              <SheetTitle>Category</SheetTitle>

              <SheetDescription>Create a your categories</SheetDescription>

              <div className="mt-8 w-full">
                <form
                  className="w-full flex flex-col gap-y-4"
                  onSubmit={handleAddCategory}
                >
                  <Label htmlFor="category-name">Category Name</Label>
                  <Input
                    onChange={(e) => setCategoryName(e.target.value)}
                    value={categoryName}
                    type="text"
                    placeholder="Category Name"
                  />

                  <Button type="submit" className="w-full">
                    Create
                  </Button>
                </form>
              </div>

              <div className="w-full h-3/5 grid place-items-center mt-8">
                {categories.length > 0 ? (
                  <ul className="w-full h-full flex flex-col gap-y-1.5">
                    {categories.map((category) => (
                      <li
                        key={category.id}
                        className="p-2 border-b border-gray-200 flex w-full items-center justify-between"
                      >
                        <p>{category.name}</p>

                        <Button
                          onClick={() => {
                            deleteCategory(category.id)
                          }}
                        >
                          Delete
                        </Button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500">No categories found</p>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  )
}
