import { useAppTheme } from '@shared/hooks'
import { Stack } from 'expo-router'

export default function AuthLayout() {
  const { theme } = useAppTheme()

  const routes = [
    { name: 'login', title: 'login' },
    { name: 'register', title: 'register' },
    { name: 'registration-success', title: 'registration-success' },
  ]

  return (
    <Stack>
      {routes.map((route) => (
        <Stack.Screen
          key={route.name}
          name={route.name}
          options={{
            headerShown: false,
            contentStyle: {
              backgroundColor: theme.background.bgPrimary,
            },
            title: route.title,
          }}
        />
      ))}
    </Stack>
  )
}
