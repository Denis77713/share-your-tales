import { useApolloClient } from '@apollo/client'
import { PostsList } from '@features/posts-list/ui/posts-list'
import {
  PostFilterType,
  useGetPostsQuery,
} from '@shared/api/graphql/generated'
import { useTheme } from '@shared/hooks'
import { Tab } from '@shared/ui'
import { useState } from 'react'
import { getStyles } from './main.style'

export const Main = () => {
  const [type, setType] = useState(PostFilterType.New)
  const [tab, setTab] = useState('left')
  const client = useApolloClient()
  const queryResult = useGetPostsQuery({
    variables: { type, limit: 10 },
  })

  const { data, refetch } = queryResult

  const handleTabPress = () => {
    const newType =
      tab === 'right' ? PostFilterType.New : PostFilterType.Top
    if (newType !== type) {
      // 👇 Очищаем кэш для СТАРОГО типа
      client.cache.evict({
        id: 'ROOT_QUERY',
        fieldName: `posts({"type":"${type}","limit":10})`,
      })
      client.cache.gc()

      // 👇 Сначала меняем тип
      setType(newType)

      // 👇 Потом рефетчим с НОВЫМ типом
      refetch({ limit: 10, type: newType })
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
        type={type}
      />
    </>
  )
}
