import {
  SignInFormData,
  SignInSchema,
} from '@features/auth/libs/validation'
import { signInReducer } from '@features/auth/model/auth-slice'
import { zodResolver } from '@hookform/resolvers/zod'
import { useSignInMutation } from '@shared/api/graphql/generated'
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

export const SignIn = () => {
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onBlur',
  })
  console.log(isValid)
  const [signIn, { loading }] = useSignInMutation()
  const [errorText, setErrorText] = useState<string | null>(null)
  const dispatch = useAppDispatch()

  const onSubmit = async (data: SignInFormData) => {
    setErrorText(null)
    try {
      const response = await signIn({
        variables: {
          email: data.email,
          password: data.password,
        },
      })
      if (response.data?.userSignIn.problem) {
        setErrorText(response.data?.userSignIn.problem.message)
      } else {
        const user = response.data?.userSignIn.user
        const token = response.data?.userSignIn.token
        dispatch(
          signInReducer({ user, token, password: data.password }),
        )
        router.replace('/(tabs)/main')
      }
    } catch (err) {
      console.log(err)
    }
  }

  const styles = useTheme(getStyles)
  return (
    <KeyboardAwareScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      bottomOffset={0}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Log in</Text>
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
        style={[styles.input, styles.lastInputSignIn]}
        label="Password"
        control={control}
        name="password"
        placeholder="Enter your password"
      />
      {errorText && (
        <ErrorMessage style={styles.error} errorText={errorText} />
      )}

      <View style={styles.bottomTextContainer}>
        <Text style={styles.bottomText}>No account?</Text>
        <TextButton
          onPress={() => router.replace('/(auth)/register')}
          text="Register"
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
