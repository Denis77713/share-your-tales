import { useApolloClient } from '@apollo/client' // 👈 добавляем
import {
  GetPostsQuery,
  useLikePostMutation,
  useUnlikePostMutation,
} from '@shared/api/graphql/generated'
import { LikeIcon, ToShareUrlIcon } from '@shared/assets'
import { useAppTheme, useTheme } from '@shared/hooks'
import { Avatar } from '@shared/uIkit'
import { format } from 'date-fns/format'
import { Image } from 'expo-image'
import { router } from 'expo-router'
import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'
import { getStyles } from './post.style'

type PostProps = {
  post: NonNullable<GetPostsQuery['posts']['data']>[0]
  isSingle?: boolean
  isUpdate?: boolean
}

export const Post: FC<PostProps> = ({ post, isSingle }) => {
  const styles = useTheme(getStyles)
  const { theme } = useAppTheme()
  const client = useApolloClient()

  const [like] = useLikePostMutation()
  const [unLike] = useUnlikePostMutation()

  const updateCache = (updatedPost: any) => {
    client.cache.modify({
      id: client.cache.identify(updatedPost),
      fields: {
        isLiked: () => updatedPost.isLiked,
        likesCount: () => updatedPost.likesCount,
      },
    })
  }

  const handleLike = async () => {
    if (post.isLiked) {
      const { data } = await unLike({
        variables: { id: post.id },
      })
      if (data?.postUnlike) {
        updateCache(data.postUnlike)
      }
    } else {
      const { data } = await like({
        variables: { id: post.id },
      })
      if (data?.postLike) {
        updateCache(data.postLike)
      }
    }
  }

  return (
    <View style={isSingle ? styles.wrapperSingle : styles.wrapper}>
      <View
        style={
          isSingle ? styles.titleWrapperSingle : styles.titleWrapper
        }
      >
        {!isSingle && <Text style={styles.title}>{post.title}</Text>}
        <Text style={styles.date}>
          {format(post.createdAt, 'dd.MM.yyyy')}
        </Text>
      </View>
      <Pressable
        onPress={() =>
          !isSingle &&
          router.navigate({
            // @ts-ignore
            pathname: `/(post)/${post.id}`,
            params: {
              id: `${post.id}`,
              title: `${post.title}`,
            },
          })
        }
      >
        <Image style={styles.img} source={{ uri: post.mediaUrl }} />
      </Pressable>
      {isSingle && (
        <Text style={styles.description}>{post.description}</Text>
      )}

      <View style={styles.bottomWrapper}>
        <View style={styles.authorWrapper}>
          {post.author.avatarUrl ? (
            <Image
              style={styles.authorImg}
              source={{ uri: String(post.author.avatarUrl) }}
            />
          ) : (
            <Avatar style={styles.authorImg} size="post" />
          )}
          {post.author.firstName && post.author.firstName ? (
            <>
              <Text style={[styles.authorText, styles.name]}>
                {post.author.firstName}
              </Text>
              <Text style={styles.authorText}>
                {post.author.lastName &&
                  `${post.author.lastName.charAt(0)}.`}
              </Text>
            </>
          ) : (
            <Text style={styles.authorText}>{post.author.email}</Text>
          )}
        </View>
        <View style={styles.iconsWrapper}>
          <Pressable style={styles.likeIcon} onPress={handleLike}>
            <LikeIcon
              fill={
                post.isLiked
                  ? theme.post.likesActive
                  : theme.post.likes
              }
              stroke={
                post.isLiked
                  ? theme.post.likesActive
                  : theme.post.likes
              }
            />
          </Pressable>
          <Text style={styles.likeText}>{post.likesCount}</Text>
          <ToShareUrlIcon />
        </View>
      </View>
    </View>
  )
}
