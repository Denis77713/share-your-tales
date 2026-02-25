import { FavoritesIcon, HomeIcon, MyPostsIcon } from '@shared/assets'
import { useAppTheme } from '@shared/index'
import { Tabs } from 'expo-router'

function TabsLayout() {
  const { theme } = useAppTheme()

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.icon.iconAccent,
        tabBarInactiveTintColor: theme.icon.iconTertiary,
      }}
    >
      <Tabs.Screen
        name="main"
        options={{
          title: 'Main',
          tabBarIcon: ({ color }) => (
            <HomeIcon fill={color} stroke={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color }) => (
            <FavoritesIcon fill={color} stroke={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="my-posts"
        options={{
          title: 'My Posts Icon',
          tabBarIcon: ({ color }) => (
            <MyPostsIcon fill={color} stroke={color} />
          ),
        }}
      />
    </Tabs>
  )
}
export default TabsLayout
