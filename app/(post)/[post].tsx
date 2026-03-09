import { Post } from '@entities/post/ui/post'
import { useGetPostQuery } from '@shared/api/graphql/generated'
import { useLocalSearchParams, useNavigation } from 'expo-router'
import { useEffect, useState } from 'react'

const PostItem = () => {
  const { id, title } = useLocalSearchParams()
  const [, setIsUnlike] = useState(false)
  const { data } = useGetPostQuery({
    variables: { id: id as string },
  })
  const navigation = useNavigation()

  useEffect(() => {
    navigation.setOptions({
      title: ` ${title}`,
    })
  }, [id])

  if (!data?.post) return null
  return (
    <Post
      post={data.post}
      isUpdate
      setIsUnlike={setIsUnlike}
      isSingle
    />
  )
}

export default PostItem
