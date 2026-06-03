<!-- src/views/LoginView.vue -->
<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-500">
    <div class="bg-white mr-7 ml-7 rounded-xl p-8 w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center">Login to LinkTrek</h2>

      <form @submit.prevent="login">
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

        <div class="mb-4 relative">
          <label class="block text-gray-700 mb-1">Password</label>
          <input
            v-model="password"
            :type="showPassword ? 'text' : 'password'"
            required
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring"
            placeholder="Enter your password"
          />
          <button
            type="button"
            @click="togglePassword"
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
          <span v-if="loading">Logging in...</span>
          <span v-else>Login</span>
        </button>

        <!-- ✅ Error Message -->
        <p v-if="error" class="text-red-600 mt-4 text-sm">{{ error }}</p>

        <!-- ✅ Forgot Password Link -->
        <p class="text-sm mt-4 text-center">
          <router-link to="/forgot-password" class="text-indigo-600 hover:underline">
            Forgot password?
          </router-link>
        </p>

        <!-- ✅ Register Link -->
        <p class="text-sm mt-2 text-center text-gray-500">
          Don't have an account?
          <router-link to="/register" class="text-indigo-600 hover:underline">Sign up</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')
const router = useRouter()

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const login = async () => {
  error.value = ''
  loading.value = true

  try {
    const res = await api.post('/login', {
      email: email.value,
      password: password.value,
    })

    const token = res.data.token
    localStorage.setItem('token', token)

    router.push('/dashboard')
  } catch (err) {
    if (err.response?.data?.error) {
      error.value = err.response.data.error
    } else if (err.response?.data?.message) {
      error.value = err.response.data.message
    } else {
      error.value = 'Login failed. Please check your credentials.'
    }
  } finally {
    loading.value = false
  }
}
</script>
