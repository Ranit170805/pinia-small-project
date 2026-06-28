<script setup>
import { useCounterStore } from '../stores/counter'
const counterStore = useCounterStore()
</script>

<template>
  <div class="assignment-card">
    <div class="widget-header">
      <div class="badge-icon bg-indigo">📊</div>
      <div>
        <h2>Counter Engine</h2>
        <p class="subtitle">Reactive global mutations with live calculated metrics</p>
      </div>
    </div>
    
    <div class="stats-showcase">
      <div class="stat-card">
        <span class="stat-label">Current Count</span>
        <span class="stat-val text-primary">{{ counterStore.count }}</span>
      </div>
      <div class="stat-card unique-gradient">
        <span class="stat-label text-white">Double Count (Getter)</span>
        <span class="stat-val text-white">{{ counterStore.doubleCount }}</span>
      </div>
    </div>

    <div class="actions-wrapper">
      <button @click="counterStore.increment" class="action-btn btn-inc">➕ Increment</button>
      <button @click="counterStore.decrement" class="action-btn btn-dec">➖ Decrement</button>
      <button @click="counterStore.reset" class="action-btn btn-res">🔄 Reset Matrix</button>
    </div>
  </div>
</template>

<style scoped>
.widget-header { display: flex; align-items: center; gap: 20px; margin-bottom: 2rem; }
.badge-icon { width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 12px; font-size: 1.5rem; }
.bg-indigo { background: rgba(79, 70, 229, 0.12); }
.subtitle { font-size: 0.9rem; color: var(--text-muted); }
.stats-showcase { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 2rem; }
.stat-card { background: var(--bg-app); border: 1px solid var(--border); padding: 1.5rem; border-radius: 14px; text-align: center; transition: transform 0.2s; }
.stat-card:hover { transform: translateY(-2px); }
.unique-gradient { background: linear-gradient(135deg, #4f46e5 0%, #3b82f6 100%); border: none; }
.stat-label { font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); }
.stat-val { display: block; font-size: 3rem; font-weight: 800; margin-top: 0.5rem; }
.text-primary { color: var(--primary); }
.text-white { color: #ffffff !important; }

/* Micro-interaction Button Set */
.actions-wrapper { display: flex; gap: 1rem; }
.action-btn { padding: 0.875rem 1.5rem; border-radius: 10px; border: none; font-weight: 600; font-size: 0.95rem; cursor: pointer; transition: all 0.2s ease; flex: 1; }
.btn-inc { background: var(--accent); color: white; }
.btn-inc:hover { background: #059669; transform: translateY(-1px); box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25); }
.btn-dec { background: var(--danger); color: white; }
.btn-dec:hover { background: var(--danger-hover); transform: translateY(-1px); box-shadow: 0 4px 12px rgba(244, 63, 94, 0.25); }
.btn-res { background: var(--bg-app); color: var(--text-main); border: 1px solid var(--border); }
.btn-res:hover { background: var(--border); }
</style>