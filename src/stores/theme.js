import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useThemeStore = defineStore('theme', () => {
  // State
  const darkMode = ref(false)

  // Action
  function toggleTheme() {
    darkMode.value = !darkMode.value
  }

  return { darkMode, toggleTheme }
})