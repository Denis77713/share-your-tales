import { useAppSelector } from '@shared/store'
import { router } from 'expo-router'
import { useEffect } from 'react'
import { Linking } from 'react-native'

export const DeepLinkHandler = () => {
  const user = useAppSelector((state) => state.auth.user)
  useEffect(() => {
    const handleDeepLink = (url: string | null) => {
      if (!url) return

      const match = url.match(/[?&]post=([a-f0-9-]+)/)

      if (match) {
        const postId = match[1]
        if (!user) {
          router.replace('/(auth)/login')
        } else {
          router.replace(`/(post)/${postId}`)
        }
      }
    }

    Linking.getInitialURL().then(handleDeepLink)
    const sub = Linking.addEventListener('url', ({ url }) =>
      handleDeepLink(url),
    )
    return () => sub.remove()
  }, [])

  return null
}
