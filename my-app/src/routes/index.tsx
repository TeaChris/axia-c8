import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import { useCategoryContext } from '@/lib/store'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  // const [isLoading, setIsLoading] = useState<boolean>(true)
  const { categories } = useCategoryContext()
  return (
    <main className="w-screen h-screen flex items-center justify-center">
      <div className="mt-16 flex flex-col gap-4 w-60">
        <ul className="w-full h-full flex flex-col gap-y-1.5">
          {categories.length === 0 ? (
            <Skeleton className="h-10 w-full" />
          ) : (
            categories.map((category) => (
              <li
                key={category.id}
                className="w-full h-10 bg-gray-100 flex items-center justify-between px-2"
              >
                <span>{category.name}</span>
                {/* <Button variant="ghost">Edit</Button> */}
              </li>
            ))
          )}
        </ul>
      </div>
    </main>
  )
}
