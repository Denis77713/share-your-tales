import { FavoritesIcon, HomeIcon, MyPostsIcon } from '@shared/assets'
import { useAppTheme } from '@shared/index'
import { Tabs } from 'expo-router'

function TabsLayout() {
  const { theme } = useAppTheme()

  const routes = [
    { name: 'main', title: 'Main', icon: HomeIcon },
    { name: 'favorites', title: 'Favorites', icon: FavoritesIcon },
    { name: 'my-posts', title: 'My Posts', icon: MyPostsIcon },
  ]

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.icon.iconAccent,
        tabBarInactiveTintColor: theme.icon.iconTertiary,
      }}
    >
      {routes.map((route) => (
        <Tabs.Screen
          key={route.name}
          name={route.name}
          options={{
            headerShown: false,
            title: route.title,
            tabBarIcon: ({ color }) => (
              <route.icon fill={color} stroke={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  )
}
export default TabsLayout
