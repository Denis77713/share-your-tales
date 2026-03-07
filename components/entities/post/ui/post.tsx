import {
  GetPostsQuery,
  useLikePostMutation,
  useUnlikePostMutation,
} from '@shared/api/graphql/generated'
import { LikeIcon, ToShareUrlIcon } from '@shared/assets'
import { useAppTheme, useTheme } from '@shared/hooks'
import { format } from 'date-fns/format'
import { Image } from 'expo-image'
import { FC, useEffect, useState } from 'react'
import { Pressable, Text, View } from 'react-native'
import { getStyles } from './post.style'

type PostProps = {
  post: NonNullable<GetPostsQuery['posts']['data']>[0]
  isUpdate?: boolean
  setPosts: React.Dispatch<
    React.SetStateAction<GetPostsQuery['posts']['data']>
  >
  setIsUnlike: React.Dispatch<React.SetStateAction<boolean>>
}

export const Post: FC<PostProps> = ({
  post,
  isUpdate,
  setPosts,
  setIsUnlike,
}) => {
  const styles = useTheme(getStyles)
  const { theme } = useAppTheme()
  const [isLike, setIsLike] = useState(post.isLiked)

  useEffect(() => {
    setIsLike(post.isLiked)
  }, [post.isLiked])

  const [like] = useLikePostMutation()
  const [unLike] = useUnlikePostMutation()

  const handleLike = () => {
    if (isLike) {
      unLike({
        variables: {
          id: post.id,
        },
      })
      if (isUpdate) {
        setIsUnlike(true)
        setPosts((prev) =>
          prev?.filter((item) => item.id !== post.id),
        )
      }
    } else {
      setIsUnlike(true)
      like({
        variables: {
          id: post.id,
        },
      })
    }
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.titleWrapper}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.date}>
          {format(post.createdAt, 'dd.MM.yyyy')}
        </Text>
      </View>
      <Image style={styles.img} source={{ uri: post.mediaUrl }} />
      <View style={styles.bottomWrapper}>
        <View style={styles.authorWrapper}>
          <Image
            style={styles.authorImg}
            source={{ uri: String(post.author.avatarUrl) }}
          />
          <Text style={styles.authorText}>
            {post.author.firstName}
          </Text>
          <Text style={styles.authorText}>
            {post.author.lastName}
          </Text>
        </View>
        <View style={styles.iconsWrapper}>
          <Pressable
            style={styles.likeIcon}
            onPress={() => {
              handleLike()
              setIsLike((prev) => !prev)
            }}
          >
            <LikeIcon
              fill={
                isLike ? theme.post.likesActive : theme.post.likes
              }
              stroke={
                isLike ? theme.post.likesActive : theme.post.likes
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
