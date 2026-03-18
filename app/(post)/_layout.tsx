import { SideMenu } from '@entities/side-menu'
import { switchUpload } from '@features/image-upload/model/image-upload-slice'
import { BackArrowIcon, CloseIcon } from '@shared/assets'
import { useAppTheme } from '@shared/hooks'
import { useAppDispatch, useAppSelector } from '@shared/store'
import { router, Stack } from 'expo-router'
import { Pressable, TouchableOpacity } from 'react-native'
import { styles } from './post.style'

export default function PostsLayout() {
  const { theme } = useAppTheme()
  const dispatch = useAppDispatch()
  const disableSwipe = useAppSelector(
    (state) => state.sideMenu.disableSwipe,
  )
  return (
    <SideMenu disableSwipe={disableSwipe}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.background.bgPrimary,
          },
          headerTintColor: theme.control.backArrow,
          headerTitleStyle: {
            fontSize: 18,
            fontWeight: '600',
            color: theme.text.textPrimary,
          },
          headerTitleAlign: 'center',
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: theme.background.bgPrimary,
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Посты',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="[post]"
          options={{
            title: 'Пост',
            headerLeft: () => (
              <TouchableOpacity
                onPress={() => router.replace('/(tabs)/main')}
              >
                <BackArrowIcon fill={theme.icon.iconPrimary} />
              </TouchableOpacity>
            ),
          }}
        />
        <Stack.Screen
          name="create-post"
          options={{
            title: 'Create post',
            headerRight: () => (
              <Pressable
                onPress={() => dispatch(switchUpload())}
                style={styles.mr}
              >
                <CloseIcon
                  width={24}
                  height={24}
                  fill={theme.control.backArrow}
                />
              </Pressable>
            ),
          }}
        />
      </Stack>
    </SideMenu>
  )
}
