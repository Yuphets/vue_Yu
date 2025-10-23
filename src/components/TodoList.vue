<template>
<div>
<div class="d-flex justify-content-between align-items-center mb-3">
<h2>My To-Dos (Composition API)</h2>
<div>
<button class="btn btn-outline-secondary me-2" @click="seedFromApi">Seed from API</button>
<button class="btn btn-outline-danger" @click="clearAll">Clear All</button>
</div>
</div>


<!-- Form child (Options API) -->
<todo-form @add-todo="addTodo" />


<div class="mt-3">
<p v-if="todos.length === 0" class="text-muted">No todos yet — add one or import sample todos.</p>
<ul class="list-group">
<todo-item v-for="todo in todos" :key="todo.id" :todo="todo" @toggle="toggleDone" @delete="deleteTodo" />
</ul>
</div>


<div class="mt-3 small text-muted">Total: {{ todos.length }} • Completed: {{ completedCount }}</div>
</div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import TodoForm from './TodoForm.vue'
import TodoItem from './TodoItem.vue'
import { loadTodos, saveTodos, fetchSampleTodos } from '../services/todoService'


const todos = ref([])


onMounted(() => {
todos.value = loadTodos()
})


watch(todos, (v) => saveTodos(v), { deep: true })


const addTodo = (title) => {
const id = 'local-' + Date.now()
todos.value.unshift({ id, title, done: false })
}


const deleteTodo = (id) => {
todos.value = todos.value.filter(t => t.id !== id)
}


const toggleDone = (id) => {
const t = todos.value.find(x => x.id === id)
if (t) t.done = !t.done
}


const clearAll = () => {
if (!confirm('Clear all todos?')) return
todos.value = []
}


const seedFromApi = async () => {
const sample = await fetchSampleTodos(5)
// merge without overwriting local IDs
todos.value = [...sample, ...todos.value]
}


const completedCount = computed(() => todos.value.filter(t => t.done).length)
</script>

<style scoped>
/* simple custom style */
</style>

