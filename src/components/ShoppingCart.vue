<script setup>
import { useCartStore } from '../stores/cart'
const cartStore = useCartStore()
</script>

<template>
  <div class="assignment-card specialized-checkout-grid">
    <div class="catalog-section">
      <h3 class="section-title">📦 Available Products</h3>
      <div class="grid-products">
        <div v-for="product in cartStore.products" :key="product.id" class="product-item-card">
          <div class="product-meta">
            <h4>{{ product.name }}</h4>
            <span class="cost-tag">${{ product.price }}</span>
          </div>
          <button @click="cartStore.addToCart(product)" class="add-to-cart-action">+ Add Item</button>
        </div>
      </div>
    </div>

    <div class="invoice-section">
      <h3 class="section-title">🛒 Active Cart Vector</h3>
      <div v-if="cartStore.cart.length === 0" class="blank-cart">
        <span class="icon">🛍️</span>
        <p>No item allocations mapped inside local arrays</p>
      </div>
      <div v-else class="active-cart-manifest">
        <ul class="manifest-items">
          <li v-for="item in cartStore.cart" :key="item.id" class="manifest-row">
            <div>
              <h5>{{ item.name }}</h5>
              <span class="subtext">{{ item.quantity }} x ${{ item.price }}</span>
            </div>
            <div class="row-right">
              <span class="item-total-cost">${{ item.price * item.quantity }}</span>
              <button @click="cartStore.removeFromCart(item.id)" class="remove-row-btn">✕</button>
            </div>
          </li>
        </ul>
        <div class="financial-summary-card">
          <div class="summary-line"><p>Quantity Total:</p> <span>{{ cartStore.totalItems }} items</span></div>
          <div class="summary-line high"><p>Aggregated Total:</p> <span class="price-highlight">${{ cartStore.totalPrice }}</span></div>
          <button @click="cartStore.clearCart" class="clear-vector-btn">Flush Cart Logs</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.specialized-checkout-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 3rem; }
.section-title { font-size: 1.1rem; font-weight: 700; margin-bottom: 1.25rem; display: flex; align-items: center; }
.grid-products { display: flex; flex-direction: column; gap: 1rem; }
.product-item-card { display: flex; justify-content: space-between; align-items: center; padding: 1.25rem; border: 1px solid var(--border); border-radius: 12px; background: var(--bg-app); transition: all 0.2s; }
.product-item-card:hover { border-color: var(--primary); transform: translateY(-1.5px); }
.product-meta h4 { font-size: 1rem; font-weight: 600; }
.cost-tag { color: var(--primary); font-weight: 700; font-size: 0.9rem; }
.add-to-cart-action { background: var(--bg-card); border: 2px solid var(--border); padding: 0.5rem 1rem; border-radius: 8px; font-weight: 600; font-size: 0.85rem; cursor: pointer; color: var(--text-main); transition: all 0.2s; }
.add-to-cart-action:hover { background: var(--primary); color: white; border-color: var(--primary); }

.invoice-section { border-left: 1px solid var(--border); padding-left: 3rem; }
.blank-cart { text-align: center; color: var(--text-muted); padding: 3rem 0; }
.blank-cart .icon { font-size: 2.5rem; display: block; margin-bottom: 0.5rem; }
.manifest-items { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.5rem; }
.manifest-row { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px dashed var(--border); padding-bottom: 0.75rem; }
.manifest-row h5 { font-size: 0.95rem; font-weight: 600; }
.subtext { font-size: 0.8rem; color: var(--text-muted); }
.row-right { display: flex; align-items: center; gap: 1rem; }
.item-total-cost { font-weight: 700; font-size: 0.95rem; }
.remove-row-btn { background: none; border: none; color: var(--danger); cursor: pointer; font-size: 0.85rem; font-weight: bold; }

.financial-summary-card { background: var(--bg-app); padding: 1.25rem; border-radius: 12px; border: 1px solid var(--border); }
.summary-line { display: flex; justify-content: space-between; font-size: 0.9rem; margin-bottom: 0.5rem; color: var(--text-muted); }
.summary-line.high { font-size: 1.05rem; font-weight: 700; color: var(--text-main); border-top: 1px solid var(--border); padding-top: 0.75rem; margin-top: 0.75rem; }
.price-highlight { color: var(--accent); font-size: 1.2rem; }
.clear-vector-btn { width: 100%; text-align: center; padding: 0.75rem; background: transparent; border: 2px dashed var(--danger); color: var(--danger); font-weight: 600; border-radius: 8px; cursor: pointer; margin-top: 1rem; transition: all 0.2s; }
.clear-vector-btn:hover { background: var(--danger); color: white; }
</style>