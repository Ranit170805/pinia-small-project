<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'

const todoStore = useTodoStore()
const newTodo = ref('')

// Local states for management tracking
const editingId = ref(null)
const editingText = ref('')

const handleAdd = () => {
  if (!newTodo.value.trim()) return
  todoStore.addTodo(newTodo.value)
  newTodo.value = ''
}

// Triggers the item edit mode row swap
const startEdit = (todo) => {
  editingId.value = todo.id
  editingText.value = todo.title
}

// Saves changes safely
const saveEdit = (id) => {
  if (editingText.value.trim()) {
    todoStore.editTodo(id, editingText.value)
    cancelEdit()
  }
}

// Restores standard presentation
const cancelEdit = () => {
  editingId.value = null
  editingText.value = ''
}
</script>

<template>
  <div class="assignment-card">
    <div class="widget-header">
      <div class="badge-icon bg-cyan">🎯</div>
      <div>
        <h2>Task Flow</h2>
        <p class="subtitle">Array operations filtered through active store state computational filters</p>
      </div>
    </div>
    
    <div class="analytics-strip">
      <div class="chip">Total Tasks <strong>{{ todoStore.totalTodos }}</strong></div>
      <div class="chip accent">Completed <strong>{{ todoStore.completedTodos }}</strong></div>
      <div class="chip warning">Pending <strong>{{ todoStore.pendingTodos }}</strong></div>
    </div>

    <div class="input-container">
      <input v-model="newTodo" placeholder="Secure next deployment goal..." @keyup.enter="handleAdd" />
      <button @click="handleAdd" class="add-btn">Add Task</button>
    </div>

    <div class="list-wrapper">
      <div v-if="todoStore.todos.length === 0" class="empty-vector">No items inside global collection vectors.</div>
      <ul v-else class="premium-todo-list">
        <li v-for="todo in todoStore.todos" :key="todo.id" :class="{ completed: todo.completed, 'is-editing': editingId === todo.id }">
          
          <div v-if="editingId === todo.id" class="edit-mode-zone">
            <input 
              v-model="editingText" 
              class="inline-edit-input" 
              @keyup.enter="saveEdit(todo.id)" 
              @keyup.esc="cancelEdit"
            />
            <div class="edit-actions">
              <button @click.stop="saveEdit(todo.id)" class="btn-save" title="Save changes">💾 Save</button>
              <button @click.stop="cancelEdit" class="btn-cancel" title="Cancel editing">✕</button>
            </div>
          </div>

          <div v-else class="view-mode-zone">
            <div class="interactive-click-zone" @click="todoStore.toggleTodo(todo.id)">
              <div class="custom-checkbox">
                <span v-if="todo.completed">✓</span>
              </div>
              <span class="todo-title-string">{{ todo.title }}</span>
            </div>
            
            <div class="row-controls">
              <button @click.stop="startEdit(todo)" class="control-trigger-btn edit-btn" title="Edit text">✏️</button>
              <button @click.stop="todoStore.deleteTodo(todo.id)" class="control-trigger-btn delete-btn" title="Remove item">🗑️</button>
            </div>
          </div>

        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.widget-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
.badge-icon { width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 12px; font-size: 1.5rem; }
.bg-cyan { background: rgba(6, 182, 212, 0.12); }
.subtitle { font-size: 0.9rem; color: var(--text-muted); }

.analytics-strip { display: flex; gap: 1rem; margin-bottom: 1.5rem; }
.chip { background: var(--bg-app); padding: 0.5rem 1rem; border-radius: 8px; font-size: 0.85rem; font-weight: 500; color: var(--text-muted); border: 1px solid var(--border); }
.chip strong { color: var(--text-main); font-weight: 700; margin-left: 0.25rem; }
.chip.accent strong { color: #4f46e5; }
.chip.warning strong { color: #f59e0b; }

.input-container { display: flex; gap: 0.75rem; margin-bottom: 1.5rem; }
.add-btn { background: #4f46e5; color: white; border: none; padding: 0 1.5rem; border-radius: 10px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
.add-btn:hover { background: #4338ca; }

.premium-todo-list { list-style: none; display: flex; flex-direction: column; gap: 0.75rem; }
.premium-todo-list li { background: var(--bg-card); border: 1px solid var(--border); border-radius: 12px; transition: all 0.2s ease; overflow: hidden; }
.premium-todo-list li:hover:not(.is-editing) { border-color: #4f46e5; transform: translateX(2px); }

/* Mode Containers */
.view-mode-zone { display: flex; justify-content: space-between; align-items: center; padding: 1.2rem 1.5rem; }
.edit-mode-zone { display: flex; align-items: center; gap: 1rem; padding: 0.9rem 1.2rem; background: rgba(79, 70, 229, 0.03); width: 100%; }

.interactive-click-zone { display: flex; align-items: center; gap: 1rem; cursor: pointer; width: 100%; }
.custom-checkbox { width: 22px; height: 22px; border: 2px solid var(--border); border-radius: 6px; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.75rem; color: white; transition: all 0.15s; background: var(--bg-card); }
li.completed .custom-checkbox { background: #10b981; border-color: #10b981; }
li.completed .todo-title-string { text-decoration: line-through; color: var(--text-muted); opacity: 0.6; }
.todo-title-string { font-size: 0.95rem; font-weight: 500; color: var(--text-main); }

/* Control Buttons and Fields */
.inline-edit-input { flex-grow: 1; padding: 0.5rem 0.75rem; border: 2px solid #4f46e5; border-radius: 8px; font-size: 0.95rem; background: var(--bg-card); color: var(--text-main); }
.edit-actions { display: flex; gap: 0.5rem; }
.btn-save { background: #10b981; color: white; border: none; padding: 0.5rem 1rem; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 0.85rem; display: flex; align-items: center; gap: 0.25rem; }
.btn-save:hover { background: #059669; }
.btn-cancel { background: transparent; border: 1px solid var(--border); color: var(--text-muted); padding: 0.5rem; border-radius: 8px; cursor: pointer; width: 32px; height: 32px; font-weight: bold; display: flex; align-items: center; justify-content: center; }
.btn-cancel:hover { background: var(--bg-app); color: var(--text-main); }

.row-controls { display: flex; gap: 0.5rem; }
.control-trigger-btn { background: none; border: none; cursor: pointer; padding: 0.5rem; border-radius: 8px; transition: all 0.2s; display: flex; align-items: center; justify-content: center; width: 34px; height: 34px; font-size: 0.95rem; }
.edit-btn:hover { background: rgba(245, 158, 11, 0.1); }
.delete-btn:hover { background: rgba(244, 63, 94, 0.1); }
.empty-vector { color: var(--text-muted); padding: 2rem; text-align: center; }
</style>