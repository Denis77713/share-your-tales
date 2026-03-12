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

  // 👇 Убрали afterCursor из variables
  const queryResult = useGetPostsQuery({
    variables: { type, limit: 10 },
  })

  const { data } = queryResult

  const handleTabPress = () => {
    const newType =
      tab === 'right' ? PostFilterType.New : PostFilterType.Top
    if (newType !== type) {
      setType(newType)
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
