<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center">Forgot Password</h2>

      <form @submit.prevent="sendResetLink">
        <div class="mb-4">
          <label class="block text-gray-700 mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring"
            placeholder="Enter your email"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
          :disabled="loading"
        >
          <span v-if="loading">Sending link...</span>
          <span v-else>Submit</span>
        </button>

        <p v-if="message" class="text-green-600 mt-4 text-sm">{{ message }}</p>
        <p v-if="error" class="text-red-600 mt-4 text-sm">{{ error }}</p>

        <p class="text-sm mt-4 text-center text-gray-500">
          Back to
          <router-link to="/login" class="text-blue-600 hover:underline">Login</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import api from '@/services/api'

const email = ref('')
const loading = ref(false)
const message = ref('')
const error = ref('')

const sendResetLink = async () => {
  message.value = ''
  error.value = ''
  loading.value = true

  try {
    await api.post('/forgot-password', { email: email.value })

    message.value = 'Password reset link sent! Please check your email.'
    email.value = ''
  } catch (err) {
    console.error(err)
    error.value = err.response?.data?.message || 'Failed to send reset link.'
  } finally {
    loading.value = false
  }
}
</script>
