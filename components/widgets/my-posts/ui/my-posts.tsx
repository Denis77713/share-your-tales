import { PostsList } from '@features/posts-list/ui/posts-list'
import {
  GetPostsQuery,
  useGetMyPostsQuery,
} from '@shared/api/graphql/generated'
import { PlusIcon } from '@shared/assets'
import { useAppTheme, useTheme } from '@shared/hooks'
import { ButtonIcon } from '@shared/ui'
import { router } from 'expo-router'
import { useState } from 'react'
import { View } from 'react-native'
import { getStyles } from './my-posts.style'

export const MyPosts = () => {
  const [posts, setPosts] = useState<GetPostsQuery['posts']['data']>(
    [],
  )
  const [cursor, setCursor] = useState<string | null>(null)
  const queryResult = useGetMyPostsQuery({
    variables: { limit: 10, afterCursor: cursor },
  })
  const { data } = queryResult
  const { theme } = useAppTheme()
  const styles = useTheme(getStyles)

  return (
    <View style={styles.wrapper}>
      <PostsList
        nextCursor={data?.myPosts.pageInfo?.afterCursor}
        data={data?.myPosts.data}
        queryResult={queryResult}
        setPosts={setPosts}
        posts={posts}
        cursor={cursor}
        setCursor={setCursor}
        text={`You haven't posted any posts yet`}
      />
      <ButtonIcon
        style={styles.createPost}
        IconColor={theme.icon.iconPlus.color.initial}
        IconOnPressColor={theme.icon.iconPlus.color.pressed}
        IconDisabledColor={theme.icon.iconPlus.color.disabled}
        IconSize={56}
        borderRadius={32}
        InnerIconColor={theme.icon.iconPlus.icon.initial}
        InnerIconDisabledColor={theme.icon.iconPlus.icon.disabled}
        InnerIconOnPressColor={theme.icon.iconPlus.icon.pressed}
        InnerIconSize={24}
        Icon={<PlusIcon />}
        onPress={() => router.navigate(`/(post)/create-post`)}
      />
    </View>
  )
}
