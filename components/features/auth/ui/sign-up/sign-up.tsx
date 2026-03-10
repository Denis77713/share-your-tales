import {
  SignUpFormData,
  SignUpSchema,
} from '@features/auth/libs/validation'
import { signUpReducer } from '@features/auth/model/auth-slice'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSignUpMutation } from '@shared/api/graphql/generated'
import { useTheme } from '@shared/hooks'
import { useAppDispatch } from '@shared/store'
import {
  Button,
  InputPassword,
  InputText,
  TextButton,
} from '@shared/ui'
import { ErrorMessage } from '@shared/ui/error-message/error-message'
import { router } from 'expo-router'
import { useState } from 'react'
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
  const [signUp, { loading }] = useSignUpMutation()
  const [errorText, setErrorText] = useState<string | null>(null)
  const dispatch = useAppDispatch()

  const onSubmit = async (data: SignUpFormData) => {
    setErrorText(null)
    try {
      const response = await signUp({
        variables: {
          email: data.email,
          password: data.password,
          passwordConfirm: data.confirmPassword,
        },
      })
      if (response.data?.userSignUp.problem) {
        setErrorText(response.data?.userSignUp.problem.message)
      } else {
        const user = response.data?.userSignUp.user
        const token = response.data?.userSignUp.token
        dispatch(
          signUpReducer({ user, token, password: data.password }),
        )
        router.replace('/(auth)/registration-success')
      }
      console.log(response)
    } catch (err) {
      console.log(err)
    }
  }

  const styles = useTheme(getStyles)

  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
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
      {errorText && (
        <ErrorMessage style={styles.error} errorText={errorText} />
      )}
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
        isLoading={loading}
      />
    </KeyboardAwareScrollView>
  )
}
