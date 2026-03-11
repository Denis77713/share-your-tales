import { useApolloClient } from '@apollo/client'
import { useCallback } from 'react'
import { Alert } from 'react-native'

export const useCacheInspector = () => {
  const client = useApolloClient()

  const inspectCache = useCallback(() => {
    // 👇 Извлекаем весь кэш
    const cacheData = client.cache.extract()

    console.log('📦 Apollo Cache Dump:')
    console.log(JSON.stringify(cacheData, null, 2))

    // 👇 Считаем количество объектов
    const objectCount = Object.keys(cacheData).length
    console.log(`📊 Всего объектов в кэше: ${objectCount}`)

    return cacheData
  }, [client])

  const findInCache = useCallback(
    (searchTerm: string) => {
      const cacheData = client.cache.extract()
      const results: any[] = []

      Object.entries(cacheData).forEach(([key, value]) => {
        if (
          key.includes(searchTerm) ||
          JSON.stringify(value).includes(searchTerm)
        ) {
          results.push({ key, value })
        }
      })

      console.log(
        `🔍 Найдено ${results.length} результатов для "${searchTerm}":`,
      )
      console.log(JSON.stringify(results, null, 2))

      return results
    },
    [client],
  )

  const readQueryFromCache = useCallback(
    (query: any, variables?: any) => {
      try {
        const data = client.cache.readQuery({ query, variables })
        console.log('📖 Данные из кэша:', data)
        return data
      } catch (error) {
        console.log('❌ Данных в кэше нет:', error)
        return null
      }
    },
    [client],
  )

  const clearCache = useCallback(() => {
    client.cache.reset().then(() => {
      console.log('🧹 Кэш очищен')
      Alert.alert('Кэш Apollo очищен')
    })
  }, [client])

  return {
    inspectCache,
    findInCache,
    readQueryFromCache,
    clearCache,
  }
}
