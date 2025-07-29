// import { useState } from 'react'
// import Profile from './components/profile/profile'
import { Cart } from './components/cart/cart'
import { Form } from './components/form/form'

import { useFetch } from './utils/fetch'

const App = () => {
  const { data, error, isLoading } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  )

  return (
    <div className="w-screen h-screen grid place-items-center">
      <div className="w-4/5 h-[90%] grid grid-cols-4 gap-x-2 gap-y-8">
        {data.map((items) => (
          <div
            key={items.id}
            className="p-4 w-60 h-60 rounded-md shadow-neutral-500 shadow-sm bg-white flex flex-col items-center gap-y-2.5"
          >
            <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
              <img
                src={`https://picsum.photos/seed/${items.id}/200/300`}
                alt={items.title}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <h5 className="text-sm font-semibold text-gray-800 text-center">
              {items.title}
            </h5>
            <p className="text-xs text-gray-600 text-center">{items.body}</p>
          </div>
        ))}
      </div>
    </div>
    // <div className="w-screen h-screen grid place-items-center">
    //   {/* <Form /> */}

    //   <Cart />
    //   {/* <h1>this is a change</h1> */}

    //   {/* <Card name='Axia Affrica' color='' textColor='#eee'/> */}
    // </div>
  )
}

export default App
