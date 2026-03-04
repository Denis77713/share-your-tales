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
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller'
import { getStyles } from '../auth.style'

export const SignUp = () => {
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onBlur',
  })
  const onSubmit = (data: SignUpFormData) => {
    console.log(data)
  }

  const styles = useTheme(getStyles)

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      bottomOffset={20}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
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
        style={[styles.lastInputSignUp, styles.input]}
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
    </KeyboardAwareScrollView>
  )
}
