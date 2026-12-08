export const useNavigation = () => {
  return useAsyncData('navigation', () => 
    queryCollection('content').path('/navigation').first()
  )
}
