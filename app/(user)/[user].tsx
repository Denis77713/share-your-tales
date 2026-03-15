import { updateUser } from '@features/auth'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  GenderType,
  useEditProfileMutation,
} from '@shared/api/graphql/generated'
import { useAppDispatch, useAppSelector } from '@shared/store'
import { Button, InputText } from '@shared/ui'
import { Avatar } from '@shared/uIkit'
import { useForm } from 'react-hook-form'
import { ScrollView, Text } from 'react-native'
import z from 'zod'

export const SignInSchema = z.object({
  birthDate: z.string().optional(),
  avatarUrl: z.string().optional(),
  country: z.string().optional(),
  email: z.string().optional(),
  firstName: z.string().optional(),
  gender: z.enum([GenderType.Female, GenderType.Male]).optional(),
  lastName: z.string().optional(),
  middleName: z.string().optional(),
  phone: z.string().optional(),
})

export type userFormData = z.infer<typeof SignInSchema>

export default function User() {
  const [editProfile, { loading }] = useEditProfileMutation()
  const user = useAppSelector((state) => state.auth.user)
  const dispatch = useAppDispatch()

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      avatarUrl: '',
      birthDate: '',
      country: '',
      email: '',
      firstName: '',
      gender: undefined,
      lastName: '',
      middleName: '',
      phone: '',
    },
    mode: 'onBlur',
  })
  const onSubmit = async (data: userFormData) => {
    try {
      const variables = {
        email: data.email ? data.email : String(user?.email),
        ...(data.avatarUrl && { avatarUrl: data.avatarUrl }),
        ...(data.birthDate && { birthDate: data.birthDate }),
        ...(data.country && { country: data.country }),
        ...(data.firstName && { firstName: data.firstName }),
        ...(data.gender && { gender: data.gender }),
        ...(data.lastName && { lastName: data.lastName }),
        ...(data.middleName && { middleName: data.middleName }),
        ...(data.phone && { phone: data.phone }),
      }
      const response = await editProfile({ variables })

      if (response.data) {
        dispatch(updateUser(response.data.userEditProfile.user))
      }

      console.log(response)
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{ paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
    >
      <Avatar size="large" />
      <Text>Personal info</Text>
      <InputText
        name="firstName"
        label="First name"
        placeholder="Enter your first name"
        control={control}
      />
      <InputText
        name="lastName"
        label="Last name"
        placeholder="Enter your last name"
        control={control}
      />
      <InputText
        name="middleName"
        label="Surname"
        placeholder="Enter your surname"
        control={control}
      />
      <Text>Gender</Text>
      <Text>Date of birth</Text>
      <InputText
        name="birthDate"
        label="B-day"
        placeholder="Enter B-day"
        control={control}
      />
      <Text>Account info</Text>
      <InputText
        name="email"
        label="E-mail"
        placeholder="example@example.com"
        control={control}
      />
      <InputText
        name="phone"
        label="Phone number"
        placeholder="Enter your phone number"
        control={control}
      />
      <InputText
        name="country"
        label="Country"
        placeholder="Enter your country"
        control={control}
      />
      <Button text="Save" onPress={handleSubmit(onSubmit)} />
    </ScrollView>
  )
}
