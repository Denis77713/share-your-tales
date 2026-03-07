import { TYPOGRAPHY } from '@shared/styles'
import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    wrapper: {
      backgroundColor: theme.post.background,
      paddingHorizontal: 20,
      paddingVertical: 24,
      marginBottom: 4,
    },
    titleWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    title: {
      color: theme.post.title,
      ...TYPOGRAPHY.body_2_medium_16pt,
    },
    date: {
      color: theme.post.date,
      ...TYPOGRAPHY.body_6_regular_14pt,
    },
    img: {
      width: '100%',
      borderRadius: 17,
      marginBottom: 20,
      height: 240,
    },
    bottomWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10,
    },
    authorWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    authorText: {
      color: theme.post.userName,
      ...TYPOGRAPHY.body_6_regular_14pt,
    },
    authorImg: {
      width: 24,
      height: 24,
      borderRadius: 12,
      marginRight: 8,
    },
    iconsWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    likeIcon: {
      marginRight: 8,
    },
    likeText: {
      color: theme.post.likesCount,
      marginRight: 12,
      ...TYPOGRAPHY.body_6_regular_14pt,
    },
  })
}
