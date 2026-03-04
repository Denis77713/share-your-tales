import { Stack } from 'expo-router'

export default function AuthLayout() {
  const routes = [
    { name: 'login', title: 'login' },
    { name: 'register', title: 'register' },
  ]

  return (
    <Stack>
      {routes.map((route) => (
        <Stack.Screen
          key={route.name}
          name={route.name}
          options={{
            headerShown: false,

            title: route.title,
          }}
        />
      ))}
    </Stack>
  )
}
