import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useRestaurantStore = defineStore('restaurant', () => {
  // 🍔 state: Menu Catalog
  const menuItems = ref([
    { id: 'm1', name: 'Signature Wagyu Burger', price: 18, category: 'Mains', icon: '🍔' },
    { id: 'm2', name: 'Truffle Parmesan Fries', price: 9, category: 'Sides', icon: '🍟' },
    { id: 'm3', name: 'Iced Matcha Latte', price: 6, category: 'Drinks', icon: '🍵' },
    { id: 'm4', name: 'Lava Chocolate Cake', price: 11, category: 'Desserts', icon: '🍰' }
  ])

  // 📝 state: Active Order Items for the Selected Table
  const currentOrder = ref([])
  const activeTable = ref(1)

  // 📅 state: Reservations Log
  const reservations = ref([
    { id: 1, tableNum: 2, guestName: 'Alice Smith', time: '18:30', status: 'Seated' },
    { id: 2, tableNum: 4, guestName: 'Bob Jones', time: '19:40', status: 'Confirmed' },
    { id: 3, tableNum: 5, guestName: 'Clara Oswald', time: '20:00', status: 'Pending' }
  ])

  // 📊 getters
  const orderTotal = computed(() => {
    return currentOrder.value.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  })

  const totalItemsOrdered = computed(() => {
    return currentOrder.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const activeReservationsCount = computed(() => reservations.value.length)

  // ⚡ actions: Order Pipeline
  function addToOrder(item) {
    const existing = currentOrder.value.find(o => o.id === item.id)
    if (existing) {
      existing.quantity++
    } else {
      currentOrder.value.push({ ...item, quantity: 1 })
    }
  }

  function removeFromOrder(id) {
    const existing = currentOrder.value.find(o => o.id === id)
    if (existing) {
      if (existing.quantity > 1) {
        existing.quantity--
      } else {
        currentOrder.value = currentOrder.value.filter(o => o.id !== id)
      }
    }
  }

  function clearOrder() {
    currentOrder.value = []
  }

  // ⚡ actions: Booking Engine
  function addReservation(guestName, tableNum, time) {
    if (!guestName.trim() || !tableNum || !time) return
    reservations.value.push({
      id: Date.now(),
      tableNum: parseInt(tableNum),
      guestName: guestName.trim(),
      time,
      status: 'Confirmed'
    })
  }

  function cancelReservation(id) {
    reservations.value = reservations.value.filter(r => r.id !== id)
  }

  return {
    menuItems,
    currentOrder,
    activeTable,
    reservations,
    orderTotal,
    totalItemsOrdered,
    activeReservationsCount,
    addToOrder,
    removeFromOrder,
    clearOrder,
    addReservation,
    cancelReservation
  }
})