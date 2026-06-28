import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTodoStore = defineStore('todo', () => {
  const todos = ref([
    { id: 1, title: 'Learn Vue.js', completed: false },
    { id: 2, title: 'Master Pinia Store', completed: false },
    { id: 3, title: 'Update CV', completed: false }
  ])

  const totalTodos = computed(() => todos.value.length)
  const completedTodos = computed(() => todos.value.filter(t => t.completed).length)
  const pendingTodos = computed(() => todos.value.filter(t => !t.completed).length)

  function addTodo(title) {
    if (!title.trim()) return
    todos.value.push({
      id: Date.now(), // Generates a number timestamp
      title: title.trim(),
      completed: false
    })
  }

  function deleteTodo(id) {
    todos.value = todos.value.filter(t => t.id != id)
  }

  function toggleTodo(id) {
    const todo = todos.value.find(t => t.id == id)
    if (todo) {
      todo.completed = !todo.completed
    }
  }

  // 🛠️ FIX: Using loose comparison (==) to guarantee a match regardless of ID type
  function editTodo(id, newTitle) {
    if (!newTitle.trim()) return
    const todo = todos.value.find(t => t.id == id)
    if (todo) {
      todo.title = newTitle.trim()
    }
  }

  return { 
    todos, 
    totalTodos, 
    completedTodos, 
    pendingTodos, 
    addTodo, 
    deleteTodo, 
    toggleTodo,
    editTodo 
  }
})