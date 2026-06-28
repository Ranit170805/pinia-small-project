<script setup>
import { ref } from 'vue'
import { useMenuStore } from '../stores/menu'
import { useOrderStore } from '../stores/order'
import { useReservationsStore } from '../stores/reservations'

const menuStore = useMenuStore()
const orderStore = useOrderStore()
const resStore = useReservationsStore()

const currentSubView = ref('order') // Tab states: 'order', 'history', 'reservations'
const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks']
const tables = [1, 2, 3, 4, 5, 6, 7, 8]

// Reactive Form variables for a new booking
const formName = ref('')
const formTable = ref(1)
const formGuests = ref(2)
const formTime = ref('19:00')

const submitBooking = () => {
  if (!formName.value.trim()) return
  
  // Format standard 24h clock string to AM/PM formatting nicely
  const [hours, minutes] = formTime.value.split(':')
  const suffix = hours >= 12 ? 'PM' : 'AM'
  const formattedTime = `${((hours % 12) || 12)}:${minutes} ${suffix}`

  resStore.addReservation({
    name: formName.value,
    table: parseInt(formTable.value),
    guests: parseInt(formGuests.value),
    time: formattedTime
  })

  // Clear fields
  formName.value = ''
}
</script>

<template>
  <div class="restaurant-system-wrapper">
    <div class="system-meta-header">
      <span class="bonus-badge">⭐️ BONUS CHALLENGE</span>
      <h1 class="main-system-title">Restaurant System</h1>
      <!-- <p class="system-subtitle">3 stores · 9 actions · 6 getters · 3 components sharing state together.</p> -->
    </div>

    <div class="sub-nav-pill-row">
      <button :class="{ active: currentSubView === 'order' }" @click="currentSubView = 'order'">
        <span class="nav-icon">🍽️</span> Order
        <span class="inner-count-badge placement-blue" v-if="orderStore.currentTableTotalItems > 0">
          {{ orderStore.currentTableTotalItems }}
        </span>
      </button>
      <button :class="{ active: currentSubView === 'history' }" @click="currentSubView = 'history'">
        <span class="nav-icon">📋</span> History
        <span class="inner-count-badge font-grey" v-if="orderStore.pastOrders.length > 0">
          {{ orderStore.pastOrders.length }}
        </span>
      </button>
      <button :class="{ active: currentSubView === 'reservations' }" @click="currentSubView = 'reservations'">
        <span class="nav-icon">📅</span> Reservations
        <span class="inner-count-badge font-grey">{{ resStore.totalReservations }}</span>
      </button>
    </div>

    <div v-if="currentSubView === 'order'" class="restaurant-workspace-grid">
      <div class="panel-card menu-selection-panel">
        <div class="panel-header-block">
          <div class="panel-avatar bg-blue-tint">🍽️</div>
          <div>
            <h3>Menu</h3>
            <span class="panel-counter-string">{{ menuStore.totalItemsAvailable }} items available</span>
          </div>
        </div>

        <div class="category-filter-strip">
          <button 
            v-for="cat in categories" :key="cat" 
            :class="{ 'filter-active': menuStore.selectedCategory === cat }"
            @click="menuStore.setCategory(cat)" class="filter-pill-btn"
          >
            {{ cat }}
          </button>
        </div>

        <div class="menu-items-scroll-stack">
          <div v-for="item in menuStore.filteredMenuItems" :key="item.id" class="food-item-row-row" :class="{ 'is-disabled-soldout': item.soldOut }">
            <div class="left-item-identity">
              <span class="food-avatar">{{ item.icon }}</span>
              <div class="text-identity-details">
                <h4>{{ item.name }}</h4>
                <p class="category-subtext">{{ item.category }}</p>
              </div>
            </div>
            <div class="right-price-action-group">
              <span class="item-currency-price">${{ item.price.toFixed(2) }}</span>
              <button v-if="!item.soldOut" @click="orderStore.addItemToOrder(item)" class="add-item-trigger-btn">Add</button>
              <span v-else class="sold-out-flag-label">Sold out</span>
            </div>
          </div>
        </div>
      </div>

      <div class="panel-card invoice-ledger-panel">
        <div class="panel-header-block space-between-alignment">
          <div class="alignment-left-side-flex">
            <div class="panel-avatar bg-green-tint">📋</div>
            <div>
              <h3>Current Order</h3>
              <span class="panel-counter-string">Table {{ orderStore.selectedTable }}</span>
            </div>
          </div>
          <span class="items-bubble-count-indicator" v-if="orderStore.currentTableTotalItems > 0">
            {{ orderStore.currentTableTotalItems }} items
          </span>
        </div>

        <div class="table-selector-tabs-strip">
          <span class="table-label-tag">TABLE</span>
          <button 
            v-for="t in tables" :key="t" 
            :class="{ 'table-tab-active': orderStore.selectedTable === t }"
            @click="orderStore.setTable(t)" class="table-selector-tab-btn"
          >
            {{ t }}
          </button>
        </div>

        <div class="receipt-items-container">
          <div v-if="orderStore.currentTableItems.length === 0" class="empty-bill-manifest">
            <p>Your current active customer order vector registry is blank.</p>
          </div>
          <div v-else class="receipt-rows-scroll-stack">
            <div v-for="orderItem in orderStore.currentTableItems" :key="orderItem.id" class="receipt-billing-row">
              <div class="receipt-item-headline">
                <span class="receipt-avatar-ico">{{ orderItem.icon }}</span>
                <div>
                  <h5>{{ orderItem.name }}</h5>
                  <span class="per-unit-pricing">${{ orderItem.price.toFixed(2) }} ea.</span>
                </div>
              </div>
              <div class="quantity-math-control-actions">
                <div class="counter-stepper-box">
                  <button @click="orderStore.adjustQuantity(orderItem.id, -1)" class="step-math-btn">–</button>
                  <span class="current-quantity-digit">{{ orderItem.quantity }}</span>
                  <button @click="orderStore.adjustQuantity(orderItem.id, 1)" class="step-math-btn">+</button>
                </div>
                <span class="row-calculated-sum">${{ (orderItem.price * orderItem.quantity).toFixed(2) }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="accounting-totals-footer-deck">
          <div class="accounting-line-row">
            <span class="label-dim">Subtotal</span>
            <span class="value-bold">${{ orderStore.subtotal.toFixed(2) }}</span>
          </div>
          <div class="accounting-line-row">
            <span class="label-dim">Tax (10%)</span>
            <span class="value-bold">${{ orderStore.tax.toFixed(2) }}</span>
          </div>
          <hr class="accounting-horizontal-divider" />
          <div class="accounting-line-row main-grand-total-row">
            <span class="grand-label">Total</span>
            <span class="grand-price-figure">${{ orderStore.grandTotal.toFixed(2) }}</span>
          </div>
          <button 
            @click="orderStore.checkoutCurrentTable" class="commit-order-to-kitchen-btn"
            :disabled="orderStore.currentTableItems.length === 0"
          >
            Place Order — Table {{ orderStore.selectedTable }}
          </button>
        </div>
      </div>
    </div>

    <div v-else-if="currentSubView === 'history'" class="history-view-layout">
      <div class="panel-card full-span-card">
        <div class="panel-header-block">
          <div class="panel-avatar bg-blue-tint">📋</div>
          <div>
            <h3>Kitchen Order History Logs</h3>
            <span class="panel-counter-string">Archived checkout operations metrics</span>
          </div>
        </div>

        <div v-if="orderStore.pastOrders.length === 0" class="empty-state-card-slate">
          <div class="empty-slate-icon">📦</div>
          <p>No transactions found. Completed table checks print here smoothly.</p>
        </div>

        <div v-else class="history-log-timeline-stack">
          <div v-for="pastOrder in orderStore.pastOrders" :key="pastOrder.id" class="history-log-ticket">
            <div class="ticket-top-summary-line">
              <div class="invoice-meta-label">
                <span class="id-hash-pill">{{ pastOrder.id }}</span>
                <strong>Table {{ pastOrder.table }}</strong>
                <span class="time-stamp-label">🕒 {{ pastOrder.timestamp }}</span>
              </div>
              <span class="historical-total-figure">${{ pastOrder.total.toFixed(2) }}</span>
            </div>
            <div class="ticket-items-inline-wrap">
              <span v-for="f in pastOrder.items" :key="f.id" class="historical-item-tag">
                {{ f.icon }} {{ f.name }} <strong class="text-accent-blue">x{{ f.quantity }}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="currentSubView === 'reservations'" class="restaurant-workspace-grid">
      <div class="panel-card reservation-list-panel">
        <div class="panel-header-block">
          <div class="panel-avatar bg-green-tint">📅</div>
          <div>
            <h3>Active Hostess Bookings</h3>
            <span class="panel-counter-string">{{ resStore.totalReservations }} slots allocated</span>
          </div>
        </div>

        <div v-if="resStore.bookings.length === 0" class="empty-state-card-slate">
          <div class="empty-slate-icon">🪑</div>
          <p>No remaining dining bookings logged inside system arrays.</p>
        </div>

        <div v-else class="reservations-tabular-list">
          <div v-for="booking in resStore.bookings" :key="booking.id" class="reservation-ticket-strip">
            <div class="reservation-ticket-info-left">
              <div class="guest-avatar-bubble">{{ booking.name.charAt(0) }}</div>
              <div>
                <strong>{{ booking.name }}</strong>
                <p class="reservation-meta-details-sub">
                  Table {{ booking.table }} · <span class="badge-guest-count">{{ booking.guests }} Guests</span>
                </p>
              </div>
            </div>
            <div class="reservation-actions-right">
              <span class="time-window-badge">⏰ {{ booking.time }}</span>
              <button @click="resStore.seatReservation(booking.id)" class="checkout-reservation-btn">Seat Guest</button>
            </div>
          </div>
        </div>
      </div>

      <div class="panel-card reservation-creation-sidebar">
        <div class="panel-header-block">
          <div class="panel-avatar bg-blue-tint">📝</div>
          <div>
            <h3>Book New Dining Slot</h3>
            <span class="panel-counter-string">Inject reactive table records</span>
          </div>
        </div>

        <form @submit.prevent="submitBooking" class="reservation-interactive-form">
          <div class="form-input-group-element">
            <label>Lead Guest Name</label>
            <input v-model="formName" type="text" placeholder="e.g. Dwight Schrute" required />
          </div>

          <div class="form-dual-fields-row">
            <div class="form-input-group-element">
              <label>Target Table</label>
              <select v-model="formTable">
                <option v-for="t in tables" :key="t" :value="t">Table {{ t }}</option>
              </select>
            </div>
            <div class="form-input-group-element">
              <label>Guest Count</label>
              <input v-model="formGuests" type="number" min="1" max="12" required />
            </div>
          </div>

          <div class="form-input-group-element">
            <label>Seating Window Time</label>
            <input v-model="formTime" type="time" required />
          </div>

          <button type="submit" class="commit-new-booking-action-btn">
            Confirm & Save Reservation
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.restaurant-system-wrapper { display: flex; flex-direction: column; gap: 1.5rem; color: #1e293b; text-align: left; font-family: system-ui, -apple-system, sans-serif; }
.system-meta-header { margin-bottom: 0.5rem; }
.bonus-badge { background: #fef3c7; color: #d97706; font-size: 0.7rem; font-weight: 700; padding: 0.25rem 0.5rem; border-radius: 6px; letter-spacing: 0.02em; }
.main-system-title { font-size: 2.2rem; font-weight: 800; color: #0f172a; margin: 0.5rem 0 0.25rem 0; }
.system-subtitle { color: #64748b; font-size: 0.95rem; }

/* Navigation Tab Bars */
.sub-nav-pill-row { display: flex; gap: 0.5rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 1rem; margin-top: 0.5rem; }
.sub-nav-pill-row button { border: none; padding: 0.6rem 1.2rem; font-size: 0.9rem; font-weight: 600; border-radius: 20px; background: #f1f5f9; color: #475569; cursor: pointer; display: flex; align-items: center; gap: 0.5rem; transition: all 0.2s; }
.sub-nav-pill-row button.active { background: #3b82f6; color: white; }
.inner-count-badge { font-size: 0.75rem; font-weight: 700; padding: 0.1rem 0.4rem; border-radius: 10px; }
.inner-count-badge.placement-blue { background: rgba(255, 255, 255, 0.25); color: white; }
.inner-count-badge.font-grey { background: #e2e8f0; color: #475569; }

/* Standard Split Panels */
.restaurant-workspace-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 1.5rem; margin-top: 0.5rem; align-items: start; }
.panel-card { background: white; border: 1px solid #e2e8f0; border-radius: 16px; padding: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02); display: flex; flex-direction: column; gap: 1.25rem; }
.panel-header-block { display: flex; align-items: center; gap: 0.75rem; }
.panel-header-block.space-between-alignment { justify-content: space-between; }
.alignment-left-side-flex { display: flex; align-items: center; gap: 0.75rem; }
.panel-avatar { width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; }
.bg-blue-tint { background: #eff6ff; color: #2563eb; }
.bg-green-tint { background: #f0fdf4; color: #16a34a; }
.panel-header-block h3 { font-size: 1.15rem; font-weight: 700; margin: 0; color: #0f172a; }
.panel-counter-string { font-size: 0.8rem; color: #64748b; }
.items-bubble-count-indicator { background: #eff6ff; color: #2563eb; font-size: 0.75rem; font-weight: 600; padding: 0.25rem 0.6rem; border-radius: 12px; }

/* Filter Pill Row Strips */
.category-filter-strip { display: flex; gap: 0.4rem; flex-wrap: wrap; }
.filter-pill-btn { border: 1px solid #e2e8f0; background: white; color: #64748b; padding: 0.4rem 0.9rem; border-radius: 20px; font-size: 0.8rem; font-weight: 600; cursor: pointer; transition: all 0.15s; }
.filter-pill-btn:hover { background: #f8fafc; border-color: #cbd5e1; }
.filter-pill-btn.filter-active { background: #eff6ff; border-color: #3b82f6; color: #2563eb; }

/* Left Menu Layout Rows */
.menu-items-scroll-stack { display: flex; flex-direction: column; gap: 0.5rem; max-height: 480px; overflow-y: auto; padding-right: 0.25rem; }
.food-item-row-row { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; border-radius: 12px; border: 1px solid #f1f5f9; }
.left-item-identity { display: flex; align-items: center; gap: 0.85rem; }
.food-avatar { font-size: 1.35rem; background: #f8fafc; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border-radius: 8px; }
.text-identity-details h4 { font-size: 0.95rem; font-weight: 600; color: #334155; margin: 0; }
.category-subtext { font-size: 0.75rem; color: #94a3b8; margin: 0; }
.right-price-action-group { display: flex; align-items: center; gap: 1rem; }
.item-currency-price { font-weight: 600; color: #2563eb; font-size: 0.95rem; }
.add-item-trigger-btn { background: #f1f5f9; color: #2563eb; border: none; padding: 0.4rem 0.85rem; font-weight: 700; border-radius: 6px; font-size: 0.8rem; cursor: pointer; }
.add-item-trigger-btn:hover { background: #3b82f6; color: white; }
.is-disabled-soldout { opacity: 0.5; background: #f8fafc; }
.sold-out-flag-label { font-size: 0.75rem; color: #94a3b8; font-weight: 500; }

/* Table Tabs Row Layouts */
.table-selector-tabs-strip { display: flex; align-items: center; gap: 0.4rem; padding-bottom: 0.75rem; border-bottom: 1px solid #f1f5f9; flex-wrap: wrap; }
.table-label-tag { font-size: 0.7 Building; font-weight: 700; color: #94a3b8; margin-right: 0.25rem; letter-spacing: 0.05em; }
.table-selector-tab-btn { background: #f1f5f9; border: none; width: 28px; height: 28px; border-radius: 6px; font-size: 0.8rem; font-weight: 700; color: #475569; cursor: pointer; }
.table-selector-tab-btn.table-tab-active { background: #3b82f6; color: white; }

/* Active Receipt Details */
.receipt-items-container { min-height: 180px; display: flex; flex-direction: column; justify-content: flex-start; }
.empty-bill-manifest { text-align: center; color: #94a3b8; font-size: 0.85rem; padding: 3rem 1rem; margin: auto 0; }
.receipt-rows-scroll-stack { display: flex; flex-direction: column; gap: 0.9rem; max-height: 240px; overflow-y: auto; }
.receipt-billing-row { display: flex; justify-content: space-between; align-items: center; }
.receipt-item-headline { display: flex; align-items: center; gap: 0.65rem; }
.receipt-item-headline h5 { font-size: 0.85rem; font-weight: 600; color: #1e293b; margin: 0; }
.per-unit-pricing { font-size: 0.75rem; color: #94a3b8; }
.quantity-math-control-actions { display: flex; align-items: center; gap: 1.25rem; }
.counter-stepper-box { display: flex; align-items: center; background: #f1f5f9; border-radius: 6px; padding: 0.15rem; }
.step-math-btn { background: none; border: none; width: 24px; height: 24px; cursor: pointer; color: #64748b; font-weight: bold; }
.current-quantity-digit { font-size: 0.85rem; font-weight: 700; width: 20px; text-align: center; color: #1e293b; }
.row-calculated-sum { font-size: 0.85rem; font-weight: 600; color: #1e293b; width: 55px; text-align: right; }

/* Invoice Total Ledger Elements */
.accounting-totals-footer-deck { background: #f8fafc; border-radius: 12px; padding: 1.15rem; display: flex; flex-direction: column; gap: 0.5rem; margin-top: auto; }
.accounting-line-row { display: flex; justify-content: space-between; font-size: 0.85rem; }
.label-dim { color: #64748b; }
.value-bold { color: #334155; font-weight: 500; }
.accounting-horizontal-divider { border: 0; height: 1px; background: #e2e8f0; margin: 0.35rem 0; }
.main-grand-total-row { font-size: 0.95rem; align-items: center; margin-bottom: 0.35rem; }
.grand-label { font-weight: 700; color: #0f172a; }
.grand-price-figure { font-size: 1.2rem; font-weight: 800; color: #0f172a; }
.commit-order-to-kitchen-btn { background: #10b981; color: white; border: none; width: 100%; padding: 0.75rem; border-radius: 8px; font-weight: 700; font-size: 0.9rem; cursor: pointer; }
.commit-order-to-kitchen-btn:disabled { opacity: 0.5; cursor: not-allowed; }

/* 📋 VIEW 2 STYLE: HISTORY LOG TIMELINE TICKETS */
.history-view-layout { width: 100%; }
.full-span-card { width: 100%; box-sizing: border-box; }
.empty-state-card-slate { text-align: center; color: #94a3b8; padding: 4rem 1rem; background: #f8fafc; border-radius: 12px; border: 2px dashed #e2e8f0; }
.empty-slate-icon { font-size: 2.5rem; margin-bottom: 0.5rem; }
.history-log-timeline-stack { display: flex; flex-direction: column; gap: 0.85rem; }
.history-log-ticket { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 1.15rem; display: flex; flex-direction: column; gap: 0.75rem; }
.ticket-top-summary-line { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px dashed #e2e8f0; padding-bottom: 0.65rem; }
.invoice-meta-label { display: flex; align-items: center; gap: 0.75rem; font-size: 0.9rem; }
.id-hash-pill { background: #3b82f6; color: white; font-size: 0.75rem; font-weight: 700; padding: 0.15rem 0.5rem; border-radius: 6px; }
.time-stamp-label { font-size: 0.8rem; color: #94a3b8; }
.historical-total-figure { font-weight: 800; color: #1e293b; font-size: 1.05rem; }
.ticket-items-inline-wrap { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.historical-item-tag { background: white; border: 1px solid #e2e8f0; font-size: 0.8rem; color: #475569; padding: 0.25rem 0.6rem; border-radius: 8px; }
.text-accent-blue { color: #3b82f6; }

/* 📅 VIEW 3 STYLE: RESERVATIONS SEATING STRIPS */
.reservations-tabular-list { display: flex; flex-direction: column; gap: 0.75rem; }
.reservation-ticket-strip { display: flex; justify-content: space-between; align-items: center; padding: 0.95rem 1.15rem; border: 1px solid #e2e8f0; border-radius: 12px; background: #f8fafc; }
.reservation-ticket-info-left { display: flex; align-items: center; gap: 0.85rem; }
.guest-avatar-bubble { width: 36px; height: 36px; border-radius: 50%; background: #3b82f6; color: white; font-weight: 700; display: flex; align-items: center; justify-content: center; font-size: 0.9rem; }
.reservation-meta-details-sub { font-size: 0.8rem; color: #64748b; margin: 0.2rem 0 0 0; }
.badge-guest-count { background: #e2e8f0; color: #475569; padding: 0.05rem 0.35rem; border-radius: 4px; font-weight: 500; }
.reservation-actions-right { display: flex; align-items: center; gap: 1.25rem; }
.time-window-badge { font-weight: 600; font-size: 0.85rem; color: #334155; }
.checkout-reservation-btn { background: #3b82f6; color: white; border: none; padding: 0.45rem 0.95rem; font-weight: 700; font-size: 0.8rem; border-radius: 6px; cursor: pointer; transition: background 0.15s; }
.checkout-reservation-btn:hover { background: #2563eb; }

/* Booking Side Entry Form Styling */
.reservation-creation-sidebar { border-left: 1px solid #e2e8f0; }
.reservation-interactive-form { display: flex; flex-direction: column; gap: 1rem; }
.form-input-group-element { display: flex; flex-direction: column; gap: 0.35rem; }
.form-input-group-element label { font-size: 0.75rem; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.03em; }
.form-interactive-form input, .form-interactive-form select { width: 100%; padding: 0.6rem 0.75rem; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 0.85rem; background: white; color: #1e293b; box-sizing: border-box; }
.form-interactive-form input:focus, .form-interactive-form select:focus { border-color: #3b82f6; outline: none; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1); }
.form-dual-fields-row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
.commit-new-booking-action-btn { background: #0f172a; color: white; border: none; font-weight: 700; font-size: 0.85rem; padding: 0.7rem; border-radius: 8px; cursor: pointer; margin-top: 0.5rem; transition: background 0.15s; }
.commit-new-booking-action-btn:hover { background: #1e293b; }
</style>