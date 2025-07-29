import { useEffect, useState } from 'react'

const products = [
  {
    id: 1,
    name: 'Product 1',
    price: 29.99,
    description: 'This is a great product.',
    imageUrl: 'https://picsum.photos/200/300',
  },
  {
    id: 2,
    name: 'Product 2',
    price: 49.99,
    description: 'This is product2.',
    imageUrl: 'https://picsum.photos/200/300',
  },
  {
    id: 3,
    name: 'Product 3',
    price: 19.99,
    description: 'This is product3.',
    imageUrl: 'https://picsum.photos/200/300',
  },
]

const Cart = () => {
  const [cart, setCart] = useState([])
  const [total, setTotal] = useState(0)

  const addToCart = (product) => {
    setCart((prev) => [...prev, product])
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  useEffect(() => {
    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

    setTotal(totalPrice)
  }, [cart])

  return (
    <section className="w-4/5 h-[90%] flex flex-col gap-y-4 items-center">
      <h2 className="text-5xl font-bold">Products</h2>

      <div className="w-full grid grid-cols-3 gap-x-2 gap-y-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="shadow-neutral-200 bg-white shadow-md w-40 h-[18rem] flex flex-col gap-y-2"
          >
            <div className="w-full h-1/2 overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={product.imageUrl}
                alt={product.name}
              />
            </div>

            <div className="w-full h-[47.5%] px-2 flex flex-col gap-y-1.5">
              <h3 className="text-lg font-semibold text-gray-800">
                {product.name}
              </h3>

              <p className="text-sm text-gray-600">{product.description}</p>

              <p className="text-lg font-semibold text-gray-800">
                ${product.price}
              </p>

              <button
                onClick={() => addToCart(product)}
                className="cursor-pointer text-white text-sm w-full text-center py-1 bg-black rounded-sm"
              >
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full flex flex-col items-center gap-y-8">
        <h3 className="text-black font-bold text-3xl">Your cart</h3>

        {cart.length === 0 && <p>Cart is empty</p>}

        <ul className="w-1/2 flex flex-col gap-y-2">
          {cart.map((item, i) => (
            <li
              key={i}
              className="w-3/5 h-12 flex items-center justify-between bg-gray-100 px-4 rounded-md shadow-sm shadow-neutral-300"
            >
              <div className="flex flex-col gap-y-1.5">
                <span className="text-lg">{item.name}</span>
                <span className="text-sm">${item.price}</span>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="cursor-pointer bg-black rounded-full w-8 h-8 grid place-items-center text-white"
              >
                -
              </button>
            </li>
          ))}
        </ul>

        <h6 className="text-2xl font-bold text-black">Total: ${total}</h6>
      </div>
    </section>
  )
}

export { Cart }

// useRef
// useMemo
// useCallback
// useTranstion
// useForm

// useContext
// useReducer
