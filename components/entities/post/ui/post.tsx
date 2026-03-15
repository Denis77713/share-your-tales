import { useApolloClient } from '@apollo/client'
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
import { Pressable, Share, Text, View } from 'react-native'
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

  const updateCache = (
    updatedPost: NonNullable<GetPostsQuery['posts']['data']>[0],
  ) => {
    client.cache.modify({
      id: client.cache.identify(updatedPost),
      fields: {
        isLiked: () => updatedPost.isLiked,
        likesCount: () => updatedPost.likesCount,
      },
    })
  }

  const removeFromFavourites = (postId: string) => {
    client.cache.modify({
      id: 'ROOT_QUERY',
      fields: {
        favouritePosts(existingData = { data: [] }, { readField }) {
          return {
            ...existingData,
            data: existingData.data.filter(
              (item: any) => readField('id', item) !== postId,
            ),
          }
        },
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
        removeFromFavourites(post.id)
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

  const handleShare = async () => {
    try {
      const shareUrl = `exp://192.168.0.11:8081/--/post?post=${post.id}`

      await Share.share({
        message: shareUrl,
        url: shareUrl,
        title: post.title,
      })
    } catch (error) {
      console.error('share error:', error)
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
            <View style={styles.likeWrapper}>
              <View style={styles.likeIcon}>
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
              </View>
              <Text style={styles.likeText}>{post.likesCount}</Text>
            </View>
          </Pressable>
          <Pressable onPress={handleShare}>
            <ToShareUrlIcon />
          </Pressable>
        </View>
      </View>
    </View>
  )
}
