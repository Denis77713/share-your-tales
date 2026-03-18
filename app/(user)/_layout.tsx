import { SideMenu } from '@entities/side-menu'
import { useAppTheme } from '@shared/hooks'
import { useAppDispatch, useAppSelector } from '@shared/store'
import { TextButton } from '@shared/ui'
import { switchEditProfile } from '@widgets/edit-profile/model/edit-profile-slice'
import { router, Stack } from 'expo-router'

export default function UserLayout() {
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
          name="[user]"
          options={{
            title: 'Profile',
            headerRight: () => (
              <TextButton
                text="Done"
                onPress={() => {
                  dispatch(switchEditProfile())
                  router.back()
                }}
              />
            ),
          }}
        />
      </Stack>
    </SideMenu>
  )
}
