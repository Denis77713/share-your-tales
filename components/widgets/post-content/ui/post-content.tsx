import { Post } from '@entities/post/ui/post'
import { PostPageProps } from '@pages/post/post/ui/post-page'
import { useGetPostQuery } from '@shared/api/graphql/generated'
import { useLocalSearchParams, useNavigation } from 'expo-router'
import { useEffect, useState } from 'react'

export const PostContent: React.FC<PostPageProps> = ({ post }) => {
  const { id, title } = useLocalSearchParams()
  const [, setIsUnlike] = useState(false)
  const { data } = useGetPostQuery({
    variables: { id: post ? post : (id as string) },
  })
  const navigation = useNavigation()

  useEffect(() => {
    if (data && data.post.title) {
      navigation.setOptions({
        title: `${data.post.title}`,
      })
    } else {
      navigation.setOptions({
        title: `${title}`,
      })
    }
  }, [id, data, title, navigation])

  if (!data?.post) return null
  return <Post post={data.post} isUpdate isSingle />
}
