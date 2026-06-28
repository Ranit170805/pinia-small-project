import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // State
  const products = ref([
    { id: 101, name: 'Wireless Mouse', price: 25 },
    { id: 102, name: 'Mechanical Keyboard', price: 75 },
    { id: 103, name: 'Gaming Monitor', price: 200 }
  ])
  const cart = ref([])

  // Getters
  const totalItems = computed(() => cart.value.reduce((total, item) => total + item.quantity, 0))
  const totalPrice = computed(() => cart.value.reduce((total, item) => total + (item.price * item.quantity), 0))

  // Actions
  function addToCart(product) {
    const existingItem = cart.value.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity++
    } else {
      cart.value.push({ ...product, quantity: 1 })
    }
  }

  function removeFromCart(productId) {
    cart.value = cart.value.filter(item => item.id !== productId)
  }

  const clearCart = () => {
    cart.value = []
  }

  return { products, cart, totalItems, totalPrice, addToCart, removeFromCart, clearCart }
})