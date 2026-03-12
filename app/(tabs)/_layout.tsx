import { SideMenu } from '@entities/side-menu'
import { FavoritesIcon, HomeIcon, MyPostsIcon } from '@shared/assets'
import { useAppTheme } from '@shared/index'
import { HeaderTabs } from '@widgets/header-tabs'
import { Tabs } from 'expo-router'

function TabsLayout() {
  const { theme } = useAppTheme()

  const routes = [
    { name: 'main', title: 'Main', icon: HomeIcon },
    { name: 'favorites', title: 'Favorites', icon: FavoritesIcon },
    { name: 'my-posts', title: 'My Posts', icon: MyPostsIcon },
  ]

  return (
    <SideMenu userName="User">
      <Tabs
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: theme.icon.iconAccent,
          tabBarInactiveTintColor: theme.icon.iconTertiary,
          tabBarStyle: {
            backgroundColor: theme.background.bgPrimary,
            borderTopWidth: 0,
            borderColor: theme.background.bgTertiary,
            shadowColor: theme.background.bgTertiary,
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
            }}
          />
        ))}
      </Tabs>
    </SideMenu>
  )
}

export default TabsLayout
