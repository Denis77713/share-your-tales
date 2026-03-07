import { GetPostsQuery } from '@shared/api/graphql/generated'
import { LikeIcon, ToShareUrlIcon } from '@shared/assets'
import { useTheme } from '@shared/hooks'
import { format } from 'date-fns/format'
import { Image } from 'expo-image'
import { FC } from 'react'
import { Text, View } from 'react-native'
import { getStyles } from './post.style'

type PostProps = {
  post: NonNullable<GetPostsQuery['posts']['data']>[0]
}

export const Post: FC<PostProps> = ({ post }) => {
  const styles = useTheme(getStyles)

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
          <View style={styles.likeIcon}>
            <LikeIcon />
          </View>
          <Text style={styles.likeText}>{post.likesCount}</Text>
          <ToShareUrlIcon />
        </View>
      </View>
    </View>
  )
}
