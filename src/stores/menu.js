import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useMenuStore = defineStore('menu', () => {
  const items = ref([
    { id: 1, name: 'Bruschetta', price: 7.50, category: 'Starters', icon: '🍞', soldOut: false },
    { id: 2, name: 'Soup of the Day', price: 6.00, category: 'Starters', icon: '🥣', soldOut: false },
    { id: 3, name: 'Calamari', price: 9.50, category: 'Starters', icon: '🦑', soldOut: false },
    { id: 4, name: 'Margherita Pizza', price: 14.00, category: 'Mains', icon: '🍕', soldOut: false },
    { id: 5, name: 'Grilled Salmon', price: 22.00, category: 'Mains', icon: '🐟', soldOut: false },
    { id: 6, name: 'Beef Pasta', price: 18.50, category: 'Mains', icon: '🍝', soldOut: true },
    { id: 7, name: 'Chocolate Lava Cake', price: 8.00, category: 'Desserts', icon: '🍰', soldOut: false },
    { id: 8, name: 'Fresh Lemonade', price: 4.50, category: 'Drinks', icon: '🍋', soldOut: false }
  ])

  const selectedCategory = ref('All')

  // Getters
  const totalItemsAvailable = computed(() => items.value.length)
  const filteredMenuItems = computed(() => {
    if (selectedCategory.value === 'All') return items.value
    return items.value.filter(item => item.category === selectedCategory.value)
  })

  // Actions
  function setCategory(category) {
    selectedCategory.value = category
  }

  return { items, selectedCategory, totalItemsAvailable, filteredMenuItems, setCategory }
})