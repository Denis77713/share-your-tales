import { PostsList } from '@features/posts-list/ui/posts-list'
import {
  GetPostsQuery,
  useGetFavouritePostsQuery,
} from '@shared/api/graphql/generated'
import { useCacheInspector } from '@shared/hooks/use-сache-Inspector'
import { Button } from '@shared/ui'

import { useState } from 'react'

export const Favorites = () => {
  const [posts, setPosts] = useState<GetPostsQuery['posts']['data']>(
    [],
  )
  const [cursor, setCursor] = useState<string | null>(null)
  const queryResult = useGetFavouritePostsQuery({
    variables: { limit: 10, afterCursor: cursor },
    fetchPolicy: 'no-cache',
  })
  const { data, refetch } = queryResult

  const { inspectCache } = useCacheInspector()

  return (
    <>
      <Button text="Показать кэш" onPress={inspectCache} />
      <PostsList
        nextCursor={data?.favouritePosts.pageInfo?.afterCursor}
        data={data?.favouritePosts.data}
        queryResult={queryResult}
        setPosts={setPosts}
        posts={posts}
        cursor={cursor}
        setCursor={setCursor}
        isUpdate={true}
        text={`You haven't added anything to your favorites yet`}
      />
    </>
  )
}
