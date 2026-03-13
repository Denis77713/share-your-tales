import { router } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Linking } from 'react-native'

export const DeepLinkHandler = () => {
  const processed = useRef(false)

  useEffect(() => {
    const handleDeepLink = (url: string | null) => {
      if (processed.current) return

      console.log('🔥 LINK в DeepLinkHandler:', url)
      if (!url) return

      const match = url.match(/[?&]post=([a-f0-9-]+)/)
      if (match) {
        const postId = match[1]
        console.log('📌 Post ID в DeepLinkHandler:', postId)

        processed.current = true

        router.push({
          pathname: '/(post)/[post]',
          params: { post: postId },
        })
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
