import { PostsList } from '@features/posts-list/ui/posts-list'
import {
  GetPostsQuery,
  PostFilterType,
  useGetPostsQuery,
} from '@shared/api/graphql/generated'
import { useTheme } from '@shared/hooks'
import { UpdateToken } from '@shared/hooks/update-token'
import { Tab } from '@shared/ui'
import { useEffect, useState } from 'react'
import { getStyles } from './main.style'

export const Main = () => {
  const [type, setType] = useState(PostFilterType.New)
  const [tab, setTab] = useState('left')
  const [posts, setPosts] = useState<GetPostsQuery['posts']['data']>(
    [],
  )
  const [cursor, setCursor] = useState<string | null>(null)

  const queryResult = useGetPostsQuery({
    variables: { type, limit: 10, afterCursor: cursor },
    fetchPolicy: 'no-cache',
  })

  const { data, error, refetch } = queryResult

  useEffect(() => {
    if (error) {
      UpdateToken()
      refetch()
    }
  }, [error])

  const handleTabPress = () => {
    const newType =
      tab === 'right' ? PostFilterType.New : PostFilterType.Top

    if (newType !== type) {
      setType(newType)
      setCursor(null)
      setPosts([])

      refetch({
        type: newType,
        limit: 10,
        afterCursor: null,
      })
    }
  }

  const styles = useTheme(getStyles)

  return (
    <>
      <Tab
        style={styles.tab}
        left="new"
        right="top"
        active={tab}
        setActive={setTab}
        onPress={handleTabPress}
      />
      <PostsList
        nextCursor={data?.posts.pageInfo?.afterCursor}
        data={data?.posts.data}
        queryResult={queryResult}
        setPosts={setPosts}
        type={type}
        posts={posts}
        cursor={cursor}
        setCursor={setCursor}
      />
    </>
  )
}
