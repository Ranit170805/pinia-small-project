import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useReservationsStore = defineStore('reservations', () => {
  const bookings = ref([
    { id: 1, name: 'Michael Scott', table: 3, guests: 4, time: '07:00 PM', status: 'Confirmed' },
    { id: 2, name: 'Dwight Schrute', table: 6, guests: 2, time: '07:30 PM', status: 'Confirmed' },
    { id: 3, name: 'Jim Halpert', table: 2, guests: 2, time: '08:15 PM', status: 'Confirmed' }
  ])

  // Getters
  const totalReservations = computed(() => bookings.value.length)

  // Actions
  function addReservation(newBooking) {
    bookings.value.push({
      id: Date.now(),
      status: 'Confirmed',
      ...newBooking
    })
  }

  function seatReservation(id) {
    bookings.value = bookings.value.filter(b => b.id !== id)
  }

  return { bookings, totalReservations, addReservation, seatReservation }
})