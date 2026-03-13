import { useLocalSearchParams } from 'expo-router'
import { Text, View } from 'react-native'

export default function PostPage() {
  const { post } = useLocalSearchParams()

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text>Post ID: {post}</Text>
    </View>
  )
}
