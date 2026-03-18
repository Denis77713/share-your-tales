import { signInSubmit } from '@features/auth/api/signInSubmit'
import { useSignInMutation } from '@shared/api/graphql/generated'
import { useTheme } from '@shared/hooks'
import { useAppDispatch, useAppSelector } from '@shared/store'
import { Button, TextButton } from '@shared/ui'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { Text, View } from 'react-native'
import { getStyles } from './index.style'

const Index = () => {
  const user = useAppSelector((state) => state.auth.user)
  const password = useAppSelector((state) => state.auth.password)
  const [signIn] = useSignInMutation()
  const [, setErrorText] = useState<string | null>(null)
  const dispatch = useAppDispatch()

  useEffect(() => {
    async function signInCheck() {
      if (user) {
        signInSubmit(
          { email: user.email, password: String(password) },
          signIn,
          setErrorText,
          dispatch,
        )
      }
    }
    signInCheck()
  })

  const styles = useTheme(getStyles)
  if (user) {
    return null
  }
  return (
    <View style={styles.container}>
      <Image
        style={styles.image}
        source={require('../assets/images/indexFon.png')}
      />
      <View style={styles.button2}>
        <Text style={styles.text}>Already have an account?</Text>
        <TextButton
          text="Log in"
          onPress={() => router.replace('/(auth)/login')}
        />
      </View>
      <Button
        onPress={() => router.replace('/(auth)/register')}
        style={styles.button}
        text="Create an account"
      />
    </View>
  )
}

export default Index
