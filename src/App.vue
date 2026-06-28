<script setup>
import { ref } from 'vue'
import { useThemeStore } from './stores/theme'
import CounterWidget from './components/CounterWidget.vue'
import UserProfile from './components/UserProfile.vue'
import TodoApp from './components/TodoApp.vue'
import ShoppingCart from './components/ShoppingCart.vue'
import ThemeToggler from './components/ThemeToggler.vue'
// ✨ NEW: Import the Bonus component
import RestaurantSystem from './components/RestaurantSystem.vue'

const themeStore = useThemeStore()
const activeTab = ref('counter')
</script>

<template>
  <div :class="['app-wrapper-frame', { 'dark-theme': themeStore.darkMode }]">
    <header class="glass-navbar">
      <div class="brand-block">
        <div class="logo-circle">🍍</div>
        <div class="brand-details">
          <strong>PiniaLab</strong>
          <!-- <span class="version-label">v2.1 Core API</span> -->
        </div>
      </div>
      
      <nav class="premium-tabs-row">
        <button :class="{ active: activeTab === 'counter' }" @click="activeTab = 'counter'"><span class="tab-emoji">📊</span>Counter</button>
        <button :class="{ active: activeTab === 'user' }" @click="activeTab = 'user'"><span class="tab-emoji">👤</span>User</button>
        <button :class="{ active: activeTab === 'todos' }" @click="activeTab = 'todos'"><span class="tab-emoji">🎯</span>Todos</button>
        <button :class="{ active: activeTab === 'cart' }" @click="activeTab = 'cart'"><span class="tab-emoji">🛒</span>Cart</button>
        <button :class="{ active: activeTab === 'theme' }" @click="activeTab = 'theme'"><span class="tab-emoji">🌓</span>Theme</button>
        <button :class="{ active: activeTab === 'bonus' }" @click="activeTab = 'bonus'" class="bonus-tab-btn"><span class="tab-emoji">⭐️</span> Bonus Challenge</button>
      </nav>

      <button @click="themeStore.toggleTheme" class="floating-theme-switch">
        {{ themeStore.darkMode ? '🌙' : '☀️' }}
      </button>
    </header>

    <main class="workspace-canvas">
      <div class="view-wrapper">
        <div v-if="activeTab === 'counter'"><CounterWidget /></div>
        <div v-if="activeTab === 'user'"><UserProfile /></div>
        <div v-if="activeTab === 'todos'"><TodoApp /></div>
        <div v-if="activeTab === 'cart'"><ShoppingCart /></div>
        <div v-if="activeTab === 'theme'"><ThemeToggler /></div>
        <div v-if="activeTab === 'bonus'"><RestaurantSystem /></div>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* Keeping your global structural layout tokens pristine */
.app-wrapper-frame { min-height: 100vh; background-color: var(--bg-app); transition: background-color 0.3s; }
.glass-navbar { display: flex; justify-content: space-between; align-items: center; background-color: rgba(255, 255, 255, 0.75); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid rgba(226, 232, 240, 0.8); padding: 0.75rem 2rem; position: sticky; top: 0; z-index: 1000; }
.dark-theme .glass-navbar { background-color: rgba(17, 24, 39, 0.75); border-bottom: 1px solid rgba(31, 41, 55, 0.8); }

.brand-block { display: flex; align-items: center; gap: 0.75rem; }
.logo-circle { width: 36px; height: 36px; background: var(--primary-light); display: flex; align-items: center; justify-content: center; border-radius: 10px; font-size: 1.2rem; }
.brand-details strong { font-size: 1.05rem; font-weight: 700; }
.version-label { font-size: 0.7rem; color: var(--text-muted); }

.premium-tabs-row { display: flex; background: var(--bg-app); padding: 0.35rem; border-radius: 12px; gap: 0.25rem; border: 1px solid var(--border); }
.premium-tabs-row button { background: transparent; border: none; padding: 0.55rem 1.15rem; color: var(--text-muted); font-weight: 600; font-size: 0.9rem; cursor: pointer; border-radius: 8px; display: flex; align-items: center; gap: 0.5rem; transition: all 0.2s; }
.premium-tabs-row button.active { color: #4f46e5; background-color: var(--bg-card); box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04); }

/* Accent style highlighting the bonus button challenge tab */
.bonus-tab-btn.active { color: #d97706 !important; border: 1px solid #f59e0b; }

.floating-theme-switch { width: 40px; height: 40px; border-radius: 50%; background: var(--bg-app); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; cursor: pointer; }
.workspace-canvas { max-width: 1240px; margin: 0 auto; padding: 3rem 2rem; }
</style>