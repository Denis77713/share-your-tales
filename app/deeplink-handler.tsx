import { router } from 'expo-router'
import { useEffect, useRef } from 'react'
import { Linking } from 'react-native'

export const DeepLinkHandler = () => {
  const processed = useRef(false)

  useEffect(() => {
    const handleDeepLink = (url: string | null) => {
      // Убираем processed — теперь обрабатываем всегда
      console.log('🔥 LINK в DeepLinkHandler:', url)
      if (!url) return

      const match = url.match(/[?&]post=([a-f0-9-]+)/)
      console.log('🔍 MATCH:', match)

      if (match) {
        const postId = match[1]
        console.log('📌 Post ID в DeepLinkHandler:', postId)

        // Убираем processed.current = true
        router.replace(`/(post)/${postId}`) // 👈 без дублирования параметров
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
