<script setup>
import { ref, watchEffect } from 'vue'
import { useUserStore } from '../stores/user'

const userStore = useUserStore()
const form = ref({ name: '', age: 0, email: '' })

watchEffect(() => {
  form.value = { name: userStore.name, age: userStore.age, email: userStore.email }
})

const save = () => {
  userStore.updateName(form.value.name)
  userStore.updateAge(form.value.age)
  userStore.updateEmail(form.value.email)
}
</script>

<template>
  <div class="assignment-card dashboard-split">
    <div class="profile-card-identity">
      <div class="avatar-glow">{{ form.name.charAt(0) || 'U' }}</div>
      <h3 class="username">{{ userStore.name }}</h3>
      <span class="role-tag">Global Client Scope</span>
      
      <div class="data-rows">
        <div class="data-item">🔒 <span>Age:</span> <strong>{{ userStore.age }} yrs</strong></div>
        <div class="data-item">✉️ <span>Email:</span> <strong>{{ userStore.email }}</strong></div>
      </div>
    </div>

    <div class="form-pane">
      <div class="pane-header">
        <h3>Mutation Gateway</h3>
        <!-- <p>Modify parameters across runtime contexts</p> -->
      </div>
      <form @submit.prevent="save" class="interactive-form">
        <div class="field"><label>Full Username</label><input v-model="form.name" type="text" /></div>
        <div class="field"><label>Age Track</label><input v-model="form.age" type="number" /></div>
        <div class="field"><label>Email Endpoint</label><input v-model="form.email" type="email" /></div>
        <button type="submit" class="submit-btn">Apply Parameter Updates</button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.dashboard-split { display: grid; grid-template-columns: 1fr 1.2fr; gap: 3rem; align-items: center; }
.profile-card-identity { background: linear-gradient(180deg, var(--bg-app) 0%, var(--bg-card) 100%); border: 1px solid var(--border); border-radius: 14px; padding: 2rem; text-align: center; }
.avatar-glow { width: 72px; height: 72px; background: var(--primary); color: white; font-size: 2rem; font-weight: 700; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem; box-shadow: 0 0 20px var(--primary-light); }
.username { font-size: 1.35rem; font-weight: 700; }
.role-tag { font-size: 0.75rem; background: var(--primary-light); color: var(--primary); padding: 0.25rem 0.75rem; border-radius: 20px; font-weight: 600; display: inline-block; margin-top: 0.25rem; }
.data-rows { margin-top: 1.5rem; text-align: left; display: flex; flex-direction: column; gap: 0.75rem; }
.data-item { font-size: 0.9rem; color: var(--text-muted); display: flex; justify-content: space-between; border-bottom: 1px dashed var(--border); padding-bottom: 0.5rem; }
.data-item strong { color: var(--text-main); }

.interactive-form { display: flex; flex-direction: column; gap: 1.25rem; margin-top: 1rem; }
.field label { font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.03em; color: var(--text-muted); display: block; margin-bottom: 0.35rem; }
.submit-btn { padding: 0.85rem; border-radius: 10px; background: var(--primary); color: white; border: none; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.submit-btn:hover { background: var(--primary-hover); transform: translateY(-1px); box-shadow: 0 4px 12px var(--primary-light); }
</style>