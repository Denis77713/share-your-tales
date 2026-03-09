import { Post } from '@entities/post/ui/post'
import { useGetPostQuery } from '@shared/api/graphql/generated'
import { useLocalSearchParams } from 'expo-router'
import { useState } from 'react'

const Index = () => {
  const { id } = useLocalSearchParams()
  const [isUnlike, setIsUnlike] = useState(false)
  const { data } = useGetPostQuery({
    variables: { id: id as string },
  })

  if (!data?.post) return <></>
  return <Post post={data.post} isUpdate setIsUnlike={setIsUnlike} />
}

export default Index
