<script setup>
import { useThemeStore } from '../stores/theme'
const themeStore = useThemeStore()
</script>

<template>
  <div class="assignment-card aligned-center">
    <div class="badge-icon big bg-gold">🌓</div>
    <h2>Exercise 5: Global Layout Ecosystem</h2>
    <p class="description-block">Mutate root token trees instantly across your active layout variables via context wrappers.</p>
    
    <div class="interactive-preview-toggle" :class="{ 'dark-mode-active': themeStore.darkMode }">
      <div class="toggle-indicator-ball"></div>
      <span class="preview-text-log">{{ themeStore.darkMode ? 'Dark System Active 🌙' : 'Light System Active ☀️' }}</span>
    </div>

    <button @click="themeStore.toggleTheme" class="master-theme-trigger">
      Switch Application Framework Mode
    </button>
  </div>
</template>

<style scoped>
.aligned-center { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 1.25rem; }
.bg-gold { background: rgba(245, 158, 11, 0.12); }
.badge-icon.big { width: 64px; height: 64px; font-size: 2rem; border-radius: 16px; }
.description-block { max-width: 500px; color: var(--text-muted); font-size: 0.95rem; }

.interactive-preview-toggle { display: flex; align-items: center; gap: 1rem; background: #e2e8f0; color: #0f172a; padding: 0.75rem 1.5rem; border-radius: 50px; font-weight: 700; font-size: 0.9rem; min-width: 240px; justify-content: center; border: 2px solid transparent; transition: all 0.3s; position: relative; }
.interactive-preview-toggle.dark-mode-active { background: #1e293b; color: #ffffff; border-color: var(--primary); }

.master-theme-trigger { margin-top: 1rem; padding: 0.875rem 2rem; border-radius: 10px; background: var(--text-main); color: var(--bg-card); border: none; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.master-theme-trigger:hover { transform: translateY(-1px); opacity: 0.9; }
</style>