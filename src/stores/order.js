import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useOrderStore = defineStore('order', () => {
  const selectedTable = ref(1)
  const pastOrders = ref([]) // History log repository array

  const tableOrders = ref({
    1: [
      { id: 1, name: 'Bruschetta', price: 7.50, icon: '🍞', quantity: 1 },
      { id: 2, name: 'Soup of the Day', price: 6.00, icon: '🥣', quantity: 1 }
    ]
  })

  // Getters
  const currentTableItems = computed(() => tableOrders.value[selectedTable.value] || [])
  const currentTableTotalItems = computed(() => currentTableItems.value.reduce((acc, item) => acc + item.quantity, 0))
  const subtotal = computed(() => currentTableItems.value.reduce((acc, item) => acc + (item.price * item.quantity), 0))
  const tax = computed(() => subtotal.value * 0.10)
  const grandTotal = computed(() => subtotal.value + tax.value)

  // Actions
  function setTable(tableNum) { selectedTable.value = tableNum }

  function addItemToOrder(item) {
    if (item.soldOut) return
    if (!tableOrders.value[selectedTable.value]) tableOrders.value[selectedTable.value] = []
    
    const existing = tableOrders.value[selectedTable.value].find(i => i.id === item.id)
    if (existing) { existing.quantity++ } else { tableOrders.value[selectedTable.value].push({ ...item, quantity: 1 }) }
  }

  function adjustQuantity(itemId, amount) {
    const tableItems = tableOrders.value[selectedTable.value]
    if (!tableItems) return
    const item = tableItems.find(i => i.id === itemId)
    if (item) {
      item.quantity += amount
      if (item.quantity <= 0) tableOrders.value[selectedTable.value] = tableItems.filter(i => i.id !== itemId)
    }
  }

  // New checkout submission action
  function checkoutCurrentTable() {
    if (currentTableItems.value.length === 0) return

    pastOrders.value.unshift({
      id: `INV-${Date.now().toString().slice(-4)}`,
      table: selectedTable.value,
      items: [...currentTableItems.value],
      total: grandTotal.value,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    })

    tableOrders.value[selectedTable.value] = [] // Reset table
  }

  return {
    selectedTable,
    pastOrders,
    currentTableItems,
    currentTableTotalItems,
    subtotal,
    tax,
    grandTotal,
    setTable,
    addItemToOrder,
    adjustQuantity,
    checkoutCurrentTable
  }
})