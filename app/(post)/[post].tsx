import { PostPage } from '@pages/post/post/ui/post-page'
import { usePathname } from 'expo-router'

export default function Post() {
  const pathname = usePathname()
  const postId = pathname.split('/').pop()

  return <PostPage post={postId} />
}
