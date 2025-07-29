/*
 * ############################################################################### *
 * Created Date: We Jul 2025                                                   *
 * Author: Boluwatife Olasunkanmi O.                                           *
 * -----                                                                       *
 * Last Modified: Wed Jul 23 2025                                              *
 * Modified By: Boluwatife Olasunkanmi O.                                      *
 * -----                                                                       *
 * HISTORY:                                                                    *
 * Date      	By	Comments                                                   *
 * ############################################################################### *
 */

import * as z from 'zod'

export const signupSchema = z.object({
  fullname: z
    .string()
    .min(3, {
      message: 'Fullname must be at least 3 characters long',
    })
    .nonempty({
      message: 'Fullname is required',
    }),
  email: z
    .string()
    .email({
      message: 'Please enter a valid email address',
    })
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
    .nonempty({
      message: 'Email is required',
    }),
  address: z
    .string()
    .min(5, {
      message: 'Address must be at least 5 characters long',
    })
    .nonempty({
      message: 'Address is required',
    }),
})

export type TSignupFormData = z.infer<typeof signupSchema>
