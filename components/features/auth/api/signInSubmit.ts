import { SignInMutationFn } from '@shared/api/graphql/generated'
import { AppDispatch } from '@shared/store'
import { router } from 'expo-router'
import { SignInFormData } from '../libs/validation'
import { logout, signInReducer } from '../model/auth-slice'

export const signInSubmit = async (
  data: SignInFormData,
  signIn: SignInMutationFn,
  setErrorText: React.Dispatch<React.SetStateAction<string | null>>,
  dispatch: AppDispatch,
) => {
  setErrorText(null)
  try {
    const response = await signIn({
      variables: {
        email: data.email.trim(),
        password: data.password.trim(),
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
    dispatch(logout())
    router.replace('/(auth)/login')
    console.log(err)
  }
}
