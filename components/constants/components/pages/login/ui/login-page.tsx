import { TextButton } from '@shared/ui/text-button/text-button'
import { router } from 'expo-router'

export const LoginPage = () => {
  return (
    <>
      <TextButton
        onPress={() => router.replace('/(auth)/register')}
        text="Register"
      />
    </>
  )
}
