import { useState } from 'react'

// import {MoveRight} from 'lucide-react'

const Form = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  const [error, setError] = useState()

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // validation
    if (!formData.name || !formData.email || !formData.password) {
      setError('All fields are required')
    } else {
      setError('')
      console.log('Form submitted:', formData)

      //   set the data to the backend here
    }
  }

  return (
    <section className="flex flex-col items-center gap-y-8 w-3/5 h-[30rem] rounded-md p-2.5 bg-white">
      <h3 className="text-3xl font-extrabold text-blue-500">SignUp Form</h3>

      {error && (
        <p className="text-sm text-rose-400 font-bold px-12 py-1.5 bg-rose-100 rounded-sm">
          {error}
        </p>
      )}

      <form
        className="w-full h-max flex flex-col gap-y-4 px-5"
        onSubmit={handleSubmit}
      >
        <div className="w-full flex flex-col gap-y-1.5">
          <label htmlFor="name" className="text-lg text-blue-500 font-medium">
            Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full h-10 px-3 rounded-md bg-neutral-200 text-gray-800 outline-none focus:ring-2 focus:ring-neutral-50"
          />
        </div>

        <div className="w-full flex flex-col gap-y-1.5">
          <label htmlFor="email" className="text-lg text-blue-500 font-medium">
            Email
          </label>

          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full h-10 px-3 rounded-md bg-neutral-200 text-gray-800 outline-none focus:ring-2 focus:ring-neutral-50"
          />
        </div>

        <div className="w-full flex flex-col gap-y-1.5">
          <label
            htmlFor="password"
            className="text-lg text-blue-500 font-medium"
          >
            Password
          </label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="w-full h-10 px-3 rounded-md bg-blue-50 text-gray-800 outline-none focus:ring-2 focus:ring-neutral-50"
          />
        </div>

        <button className="cursor-pointer w-full h-10 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors">
          Submit
        </button>
      </form>
    </section>
  )
}

export { Form }

// useTransition
// useForm
// useRef
// useCallback
// useMemo
