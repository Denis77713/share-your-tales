import { signInReducer } from '@features/auth'
import { useSignInMutation } from '@shared/api/graphql/generated'
import { useAppDispatch, useAppSelector } from '@shared/store'
import { useEffect } from 'react'

export const UpdateToken = () => {
  const [signIn] = useSignInMutation()
  const user = useAppSelector((state) => state.auth.user)
  const password = useAppSelector((state) => state.auth.password)
  const dispatch = useAppDispatch()

  useEffect(() => {
    const onSubmit = async () => {
      const response = await signIn({
        variables: {
          email: String(user?.email),
          password: String(password),
        },
      })
      const token = response.data?.userSignIn.token
      dispatch(signInReducer({ user, token, password }))
    }
    onSubmit()
  }, [])
}
