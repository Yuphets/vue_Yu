<template>
  <div class="users-container">
    <h2>Users List</h2>
    <div class="controls">
      <button @click="fetchUsers" class="refresh-btn" :disabled="loading">
        {{ loading ? 'Loading...' : 'Refresh Users' }}
      </button>
    </div>

    <div v-if="loading" class="loading">Loading users...</div>

    <div v-if="error" class="error">
      Error: {{ error }}
      <button @click="fetchUsers" class="retry-btn">Retry</button>
    </div>

    <div v-if="!loading && !error && users.length === 0" class="no-users">
      No users found.
    </div>

    <div v-if="users.length > 0" class="user-grid">
      <div v-for="user in users" :key="user.id" class="user-card">
        <h3>{{ user.name }}</h3>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Phone:</strong> {{ user.phone }}</p>
        <p><strong>Website:</strong> {{ user.website }}</p>
        <p><strong>Company:</strong> {{ user.company.name }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import axios from 'axios'

export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Users',
  setup() {
    const users = ref([])
    const loading = ref(false)
    const error = ref(null)

    const fetchUsers = async () => {
      loading.value = true
      error.value = null

      try {
        // Using JSONPlaceholder API for demo purposes
        const response = await axios.get('https://jsonplaceholder.typicode.com/users')
        users.value = response.data
      } catch (err) {
        error.value = err.message
        console.error('Error fetching users:', err)
      } finally {
        loading.value = false
      }
    }

    onMounted(() => {
      fetchUsers()
    })

    return {
      users,
      loading,
      error,
      fetchUsers
    }
  }
}
</script>

<style scoped>
.controls {
  margin-bottom: 2rem;
}

.refresh-btn {
  background: #28a745;
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
}

.refresh-btn:hover:not(:disabled) {
  background: #218838;
}

.refresh-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.retry-btn {
  background: #dc3545;
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 3px;
  margin-left: 1rem;
  cursor: pointer;
}

.retry-btn:hover {
  background: #c82333;
}

.no-users {
  text-align: center;
  padding: 2rem;
  color: #666;
  font-style: italic;
}
</style>
