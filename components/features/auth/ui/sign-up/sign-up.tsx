import {
  SignUpFormData,
  SignUpSchema,
} from '@features/auth/libs/validation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useTheme } from '@shared/hooks'
import {
  Button,
  InputPassword,
  InputText,
  TextButton,
} from '@shared/ui'
import { router } from 'expo-router'
import { useForm } from 'react-hook-form'
import { Text, View } from 'react-native'
import { getStyles } from '../auth.style'

export const SignUp = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onBlur',
  })
  const onSubmit = (data: SignUpFormData) => {
    console.log(data)
  }
  console.log(errors)

  const styles = useTheme(getStyles)

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Join us</Text>
      <Text style={styles.description}>
        You will be able to fully communicate
      </Text>
      <InputText
        style={styles.input}
        label="E-mail"
        control={control}
        name="email"
        placeholder="Enter your e-mail"
      />
      <InputPassword
        style={styles.input}
        label="Password"
        control={control}
        name="password"
        placeholder="Enter your password"
      />
      <InputPassword
        style={[styles.lastInputLogin, styles.input]}
        label="Confirm password"
        control={control}
        name="confirmPassword"
        placeholder="Confirm your password"
      />
      <View style={styles.bottomTextContainer}>
        <Text style={styles.bottomText}>
          Already have an account?
        </Text>
        <TextButton
          onPress={() => router.replace('/(auth)/login')}
          text="Log in"
        />
      </View>
      <Button
        style={styles.button}
        text="Continue"
        onPress={handleSubmit(onSubmit)}
        disabled={!isValid}
      />
    </View>
  )
}
