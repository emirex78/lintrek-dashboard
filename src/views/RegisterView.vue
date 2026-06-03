<!-- src/views/RegisterView.vue -->
<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-500">
    <div class="bg-white shadow-sm rounded-xl p-8 w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center">Create an Account</h2>

      <form @submit.prevent="register">
        <div class="mb-4">
          <label class="block text-gray-700 mb-1">Name</label>
          <input
            v-model="name"
            type="text"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring"
            placeholder="Your full name"
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-700 mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring"
            placeholder="Email address"
          />
        </div>

        <div class="mb-4 relative">
          <label class="block text-gray-700 mb-1">Password</label>
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring"
            placeholder="Password"
          />
          <button
            type="button"
            @click="togglePassword"
            class="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
          >
        <i :class="showPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
          </button>
        </div>

        <div class="mb-6 relative">
          <label class="block text-gray-700 mb-1">Confirm Password</label>
          <input
            v-model="password_confirmation"
            :type="showConfirmPassword ? 'text' : 'password'"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring"
            placeholder="Confirm password"
          />
          <button
            type="button"
            @click="toggleConfirmPassword"
            class="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
          >
          <i :class="showPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
          </button>
        </div>

        <button
          type="submit"
          class="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold"
          :disabled="loading"
        >
          <span v-if="loading">Registering...</span>
          <span v-else>Register</span>
        </button>

        <p v-if="error" class="text-red-600 mt-4 text-sm">{{ error }}</p>
        <p class="text-sm mt-4 text-center text-gray-500">
          Already have an account?
          <router-link to="/login" class="text-indigo-600 hover:underline">Login here</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'

const name = ref('')
const email = ref('')
const password = ref('')
const password_confirmation = ref('')
const error = ref('')
const loading = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const router = useRouter()

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const toggleConfirmPassword = () => {
  showConfirmPassword.value = !showConfirmPassword.value
}

const register = async () => {
  error.value = ''
  loading.value = true
  try {
    const res = await api.post('/register', {
      name: name.value,
      email: email.value,
      password: password.value,
      password_confirmation: password_confirmation.value
    })

    const token = res.data.token
    localStorage.setItem('token', token)

    router.push('/dashboard')
  } catch (err) {
    console.error(err)
    if (err.response?.data?.message) {
      error.value = err.response.data.message
    } else {
      error.value = 'Registration failed. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>
