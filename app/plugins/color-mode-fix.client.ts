export default defineNuxtPlugin(() => {
  const colorMode = useColorMode()

  watch(
    () => colorMode.value,
    (val) => {
      const theme = val === 'dark' ? 'dark' : 'light'
      document.documentElement.setAttribute('data-theme', theme)
    },
    { immediate: true }
  )
})
