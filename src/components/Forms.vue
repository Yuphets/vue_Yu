<template>
  <div class="form-container">
    <h2>User Registration Form</h2>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label class="form-label" for="name">Name</label>
        <input
          id="name"
          v-model="formData.name"
          type="text"
          class="form-input"
          :class="{ 'error-input': errors.name }"
          placeholder="Enter your name"
        />
        <div v-if="errors.name" class="error-message">{{ errors.name }}</div>
      </div>

      <div class="form-group">
        <label class="form-label" for="email">Email</label>
        <input
          id="email"
          v-model="formData.email"
          type="email"
          class="form-input"
          :class="{ 'error-input': errors.email }"
          placeholder="Enter your email"
        />
        <div v-if="errors.email" class="error-message">{{ errors.email }}</div>
      </div>

      <div class="form-group">
        <label class="form-label" for="password">Password</label>
        <input
          id="password"
          v-model="formData.password"
          type="password"
          class="form-input"
          :class="{ 'error-input': errors.password }"
          placeholder="Enter your password"
        />
        <div v-if="errors.password" class="error-message">{{ errors.password }}</div>
      </div>

      <div class="form-group">
        <label class="form-label" for="confirmPassword">Confirm Password</label>
        <input
          id="confirmPassword"
          v-model="formData.confirmPassword"
          type="password"
          class="form-input"
          :class="{ 'error-input': errors.confirmPassword }"
          placeholder="Confirm your password"
        />
        <div v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</div>
      </div>

      <div class="form-group">
        <label class="form-label" for="age">Age</label>
        <input
          id="age"
          v-model.number="formData.age"
          type="number"
          class="form-input"
          :class="{ 'error-input': errors.age }"
          placeholder="Enter your age"
        />
        <div v-if="errors.age" class="error-message">{{ errors.age }}</div>
      </div>

      <button type="submit" class="submit-btn" :disabled="isSubmitting">
        {{ isSubmitting ? 'Submitting...' : 'Register' }}
      </button>

      <div v-if="submitMessage" class="success-message">
        {{ submitMessage }}
      </div>
    </form>
  </div>
</template>

<script>
import { ref } from 'vue'

export default {
  // eslint-disable-next-line vue/multi-word-component-names, vue/no-reserved-component-names
  name: 'Form',
  setup() {
    const formData = ref({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      age: ''
    })

    const errors = ref({})
    const isSubmitting = ref(false)
    const submitMessage = ref('')

    const validateForm = () => {
      errors.value = {}

      // Name validation
      if (!formData.value.name.trim()) {
        errors.value.name = 'Name is required'
      } else if (formData.value.name.length < 2) {
        errors.value.name = 'Name must be at least 2 characters'
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!formData.value.email) {
        errors.value.email = 'Email is required'
      } else if (!emailRegex.test(formData.value.email)) {
        errors.value.email = 'Please enter a valid email address'
      }

      // Password validation
      if (!formData.value.password) {
        errors.value.password = 'Password is required'
      } else if (formData.value.password.length < 6) {
        errors.value.password = 'Password must be at least 6 characters'
      }

      // Confirm password validation
      if (!formData.value.confirmPassword) {
        errors.value.confirmPassword = 'Please confirm your password'
      } else if (formData.value.password !== formData.value.confirmPassword) {
        errors.value.confirmPassword = 'Passwords do not match'
      }

      // Age validation
      if (!formData.value.age) {
        errors.value.age = 'Age is required'
      } else if (formData.value.age < 18) {
        errors.value.age = 'You must be at least 18 years old'
      } else if (formData.value.age > 120) {
        errors.value.age = 'Please enter a valid age'
      }

      return Object.keys(errors.value).length === 0
    }

    const handleSubmit = async () => {
      if (!validateForm()) {
        return
      }

      isSubmitting.value = true
      submitMessage.value = ''

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))

        // In a real application, you would make an actual API call here:
        // const response = await axios.post('/api/register', formData.value)

        submitMessage.value = 'Registration successful! Redirecting...'

        // Redirect after successful submission
        setTimeout(() => {
          // this.$router.push('/users') // Uncomment for actual routing
          console.log('Form submitted:', formData.value)
          // Reset form
          formData.value = {
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            age: ''
          }
        }, 2000)
      } catch (error) {
        submitMessage.value = 'An error occurred. Please try again.'
        console.error('Submission error:', error)
      } finally {
        isSubmitting.value = false
      }
    }

    return {
      formData,
      errors,
      isSubmitting,
      submitMessage,
      handleSubmit
    }
  }
}
</script>

<style scoped>
.error-input {
  border-color: #e74c3c !important;
}

.success-message {
  background-color: #d4edda;
  color: #155724;
  padding: 1rem;
  border-radius: 5px;
  margin-top: 1rem;
  border: 1px solid #c3e6cb;
}
</style>
