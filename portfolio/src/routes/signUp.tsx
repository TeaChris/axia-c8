import { createFileRoute } from '@tanstack/react-router'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signupSchema, type TSignupFormData } from '../lib/validator'

export const Route = createFileRoute('/signUp')({
  component: Signup,
})

function Signup() {
  const {
    reset,
    register,
    handleSubmit,

    formState: { errors },
  } = useForm<TSignupFormData>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = (data: TSignupFormData) => {
    // const formData = {
    //   name: data.fullname,
    //   email: data.email,
    //   addEventListener,
    // }

    console.log('Form submitted successfully:', data)
    reset() // Reset the form after successful submission
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100vh',
        backgroundColor: 'black',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        alignItems: 'center',
      }}
    >
      <h1 style={{ color: 'white' }}>Signup Form</h1>

      <form
        style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
        onSubmit={handleSubmit(onSubmit)}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <input
            type="text"
            {...register('fullname')}
            placeholder="Enter your fullname"
            style={{
              width: '300px',
              height: '40px',
              borderRadius: '10px',
              padding: '0 10px',
            }}
          />

          {errors.fullname && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors.fullname.message}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <input
            type="email"
            {...register('email')}
            placeholder="Enter your email"
            style={{
              width: '300px',
              height: '40px',
              borderRadius: '10px',
              padding: '0 10px',
            }}
          />

          {errors.email && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors.email.message}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <input
            type="text"
            {...register('address')}
            placeholder="Enter your address"
            style={{
              width: '300px',
              height: '40px',
              borderRadius: '10px',
              padding: '0 10px',
            }}
          />
          {errors.address && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors.address.message}
            </span>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <input
            type="password"
            {...register('address')}
            placeholder="Enter your password"
            style={{
              width: '300px',
              height: '40px',
              borderRadius: '10px',
              padding: '0 10px',
            }}
          />
          {errors.address && (
            <span style={{ color: 'red', fontSize: '12px' }}>
              {errors.address.message}
            </span>
          )}
        </div>

        <button
          type="submit"
          style={{
            width: '325px',
            height: '40px',
            borderRadius: '10px',
            color: 'black',
            backgroundColor: 'white',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Submit your form
        </button>
      </form>
    </div>
  )
}
