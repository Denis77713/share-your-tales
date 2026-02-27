import { Button } from '@shared/index'
import {
  InputBase,
  InputPassword,
  InputText,
} from '@shared/ui/inputs'
import { useForm } from 'react-hook-form'
import { View } from 'react-native'
import { zodResolver } from '../../../../node_modules/@hookform/resolvers/zod/src/zod'
import { FormData, FormSchema } from '../schema/schema'

export const TestFrom = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitted },
  } = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onSubmit',
  })
  console.log(errors)

  const onSubmit = (data: FormData) => {
    console.log(data)
  }

  return (
    <View
      style={{
        width: '100%',
        paddingHorizontal: 20,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <InputBase />
      <InputText
        label="Email"
        placeholder="Enter your Email"
        control={control}
        name="email"
        isSuccess={isSubmitted && !errors.email}
      />
      <InputPassword
        label="Password"
        control={control}
        name="password"
        placeholder="Enter your Password"
        isValid={isSubmitted && !errors.password}
        isSuccess={isSubmitted && !errors.password}
        isIconSuccess={false}
      />
      <Button
        style={{ marginBottom: 20, marginTop: 20 }}
        text="Submit"
        onPress={handleSubmit(onSubmit)}
      />
    </View>
  )
}
