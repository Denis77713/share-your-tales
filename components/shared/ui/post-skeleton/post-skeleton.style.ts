import { AppColorTheme } from '@shared/styles/theme/theme'
import { StyleSheet } from 'react-native'

export const getStyles = (theme: AppColorTheme) => {
  return StyleSheet.create({
    wrapper: {
      backgroundColor: theme.background.bgPrimary,
      paddingHorizontal: 20,
      paddingVertical: 24,
      marginBottom: 4,
    },
    wrapperSingle: {
      paddingHorizontal: 20,
      paddingVertical: 24,
      marginBottom: 4,
    },
    titleWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 12,
    },
    titleWrapperSingle: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginBottom: 12,
    },
    titleSkeleton: {
      backgroundColor: theme.background.bgTertiary,
      width: '60%',
      height: 20,
      borderRadius: 4,
    },
    dateSkeleton: {
      backgroundColor: theme.background.bgTertiary,
      width: 70,
      height: 18,
      borderRadius: 4,
    },
    imgSkeleton: {
      backgroundColor: theme.background.bgTertiary,
      width: '100%',
      height: 240,
      borderRadius: 17,
      marginBottom: 20,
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
    authorImgSkeleton: {
      backgroundColor: theme.background.bgTertiary,
      width: 24,
      height: 24,
      borderRadius: 12,
      marginRight: 8,
    },
    authorNameSkeleton: {
      backgroundColor: theme.background.bgTertiary,
      width: 80,
      height: 16,
      borderRadius: 4,
    },
    iconsWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    likeIconSkeleton: {
      backgroundColor: theme.background.bgTertiary,
      width: 24,
      height: 24,
      borderRadius: 12,
      marginRight: 12,
    },
    likeTextSkeleton: {
      backgroundColor: theme.background.bgTertiary,
      width: 20,
      height: 16,
      borderRadius: 4,
    },
    descriptionSkeleton: {
      marginBottom: 20,
    },
    descriptionLine: {
      backgroundColor: theme.background.bgTertiary,
      height: 14,
      borderRadius: 4,
      marginBottom: 6,
    },
  })
}
