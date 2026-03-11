import { SideMenu } from '@entities/side-menu'
import { useAppTheme } from '@shared/hooks'
import { Stack } from 'expo-router'

export default function PostsLayout() {
  const { theme } = useAppTheme()

  return (
    <SideMenu userName="User">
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
          name="[id]"
          options={{
            title: 'Пост',
          }}
        />
        <Stack.Screen
          name="create-post"
          options={{
            title: 'создать пост',
          }}
        />
      </Stack>
    </SideMenu>
  )
}
