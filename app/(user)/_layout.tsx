import { SideMenu } from '@entities/side-menu'
import { useAppTheme } from '@shared/hooks'
import { useAppDispatch } from '@shared/store'
import { Stack } from 'expo-router'

export default function UserLayout() {
  const { theme } = useAppTheme()
  const dispatch = useAppDispatch()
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
          name="[user]"
          options={{
            title: 'Profile',
            // headerShown: false,
          }}
        />
      </Stack>
    </SideMenu>
  )
}
