import { PostPage } from '@pages/post/post/ui/post-page'
import { usePathname } from 'expo-router'
import { Text } from 'react-native'

export default function Post() {
  const pathname = usePathname()
  const postId = pathname.split('/').pop() // 👈 берем из пути

  console.log('📦 postId из пути:', postId)

  return (
    <>
      <Text>{postId}</Text>
      <PostPage post={postId} />
    </>
  )
}
