import { SideMenu } from '@entities/side-menu'
import { FavoritesIcon, HomeIcon, MyPostsIcon } from '@shared/assets'
import { getName } from '@shared/hooks/getName'
import {
  TYPOGRAPHY,
  useAppSelector,
  useAppTheme,
} from '@shared/index'
import { HeaderTabs } from '@widgets/header-tabs'
import { Tabs } from 'expo-router'

function TabsLayout() {
  const { theme } = useAppTheme()
  const user = useAppSelector((state) => state.auth.user)
  const disableSwipe = useAppSelector(
    (state) => state.sideMenu.disableSwipe,
  )
  const routes = [
    {
      name: 'main',
      title: `Hello ${user?.firstName ? getName(user.firstName) : getName(String(user?.email))}`,
      icon: HomeIcon,
      buttonText: 'Main',
    },
    {
      name: 'favorites',
      title: 'Favorites',
      icon: FavoritesIcon,
      buttonText: 'Favorites',
    },
    {
      name: 'my-posts',
      title: 'My Posts',
      icon: MyPostsIcon,
      buttonText: 'My posts',
    },
  ]
  return (
    <SideMenu disableSwipe={disableSwipe}>
      <Tabs
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: theme.icon.iconAccent,
          tabBarInactiveTintColor: theme.icon.iconTertiary,
          tabBarStyle: {
            backgroundColor: theme.background.bgPrimary,
            borderTopWidth: 0,
            borderColor: theme.background.bgTertiary,
            shadowColor: theme.background.bgTertiary,
            height: 100,
            paddingTop: 5,
            ...TYPOGRAPHY.caption_1_regular_12pt,
          },
          header: () => (
            <HeaderTabs
              text={
                routes.find((r) => r.name === route.name)?.title || ''
              }
            />
          ),
          sceneStyle: { backgroundColor: theme.background.bgPrimary },
        })}
      >
        {routes.map((route) => (
          <Tabs.Screen
            key={route.name}
            name={route.name}
            options={{
              tabBarIcon: ({ color }) => (
                <route.icon fill={color} stroke={color} />
              ),
              tabBarLabel: route.buttonText,
            }}
          />
        ))}
      </Tabs>
    </SideMenu>
  )
}

export default TabsLayout
