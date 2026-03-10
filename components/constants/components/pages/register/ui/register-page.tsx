import { TextButton } from '@shared/ui/text-button/text-button'
import { router } from 'expo-router'

export const RegisterPage = () => {
  return (
    <>
      <TextButton
        onPress={() => router.replace('/(auth)/login')}
        text="Log in"
      />
    </>
  )
}
