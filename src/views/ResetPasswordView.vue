<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center">Reset Password</h2>

      <form @submit.prevent="resetPassword">
        <div class="mb-4">
          <label class="block text-gray-700 mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring"
            placeholder="Your email"
          />
        </div>

        <div class="mb-4 relative">
          <label class="block text-gray-700 mb-1">New Password</label>
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring"
            placeholder="New password"
          />
          <button
            type="button"
            @click="togglePassword"
            class="absolute right-3 top-9 text-gray-500 hover:text-gray-700"
          >
            {{ showPassword ? '🙈' : '👁️' }}
          </button>
        </div>

        <div class="mb-6 relative">
          <label class="block text-gray-700 mb-1">Confirm Password</label>
          <input
            v-model="password_confirmation"
            :type="showPassword ? 'text' : 'password'"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring"
            placeholder="Confirm password"
          />
        </div>

        <button
          type="submit"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
          :disabled="loading"
        >
          <span v-if="loading">Resetting...</span>
          <span v-else>Reset </span>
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
import { useRoute, useRouter } from 'vue-router'
import api from '@/services/api'

const route = useRoute()
const router = useRouter()

const email = ref('')
const password = ref('')
const password_confirmation = ref('')
const showPassword = ref(false)
const loading = ref(false)
const message = ref('')
const error = ref('')
const token = route.query.token // ✅ The reset link should contain ?token=...

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const resetPassword = async () => {
  loading.value = true
  message.value = ''
  error.value = ''

  try {
    await api.post('/reset-password', {
      token,
      email: email.value,
      password: password.value,
      password_confirmation: password_confirmation.value
    })

    message.value = 'Your password has been reset successfully!'
    // ✅ Redirect to login after short delay
    setTimeout(() => {
      router.push('/login')
    }, 1500)
  } catch (err) {
    console.error(err)
    if (err.response?.data?.message) {
      error.value = err.response.data.message
    } else {
      error.value = 'Failed to reset password. Please check your link or try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>
