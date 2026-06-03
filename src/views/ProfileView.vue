<template>
  <div class="max-w-4xl mx-auto py-8 px-4 bg-indigo-50">
    <h1 class="text-2xl font-bold mb-6">Profile</h1>

    <!-- Preferences -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-2">Preferences</h2>
      <label class="block mb-1 text-sm font-medium">Display Name</label>
      <input v-model="profile.name" type="text" class="border rounded px-4 py-2 w-full mb-2" />
      <button
        @click="updateProfile"
        :disabled="loading"
        class="bg-indigo-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? 'Saving...' : 'Update display name' }}
      </button>
    </section>

    <!-- Email addresses -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-2">Email addresses</h2>
      <p class="text-sm mb-4">Only verified emails can be used to log in.</p>
      <div class="border rounded p-4 mb-2">
        <div class="flex justify-between items-center">
          <span>{{ profile.email }}</span>
          <span class="text-green-600 text-sm">Verified</span>
        </div>
      </div>
    </section>

    <!-- Change password -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-2">Security & authentication</h2>
      <label class="block mb-1 text-sm font-medium">Current password</label>
      <input
        v-model="password.current"
        type="password"
        class="border rounded px-4 py-2 w-full mb-2"
      />
      <label class="block mb-1 text-sm font-medium">New password</label>
      <input v-model="password.new" type="password" class="border rounded px-4 py-2 w-full mb-2" />
      <label class="block mb-1 text-sm font-medium">Confirm new password</label>
      <input
        v-model="password.confirm"
        type="password"
        class="border rounded px-4 py-2 w-full mb-4"
      />
      <button
        @click="changePassword"
        :disabled="loading"
        class="bg-indigo-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? 'Saving...' : 'Change password' }}
      </button>
    </section>

    <!-- Access history (optional) -->
    <section class="mb-8">
      <h2 class="text-xl font-semibold mb-2">Access History</h2>
      <ul class="text-sm">
        <li v-for="(session, index) in accessHistory" :key="index" class="border-b py-2">
          <div>{{ session.device }} — {{ session.ip }}</div>
          <div class="text-gray-500">{{ session.time }}</div>
        </li>
      </ul>
    </section>

    <!-- Danger Zone -->
    <section class="mb-8">
      <button @click="deleteAccount" class="bg-red-600 text-white px-4 py-2 rounded">
        Delete Account
      </button>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api'
import useToast from '@/composables/useToast'

const profile = ref({
  name: '',
  email: '',
})
const password = ref({
  current: '',
  new: '',
  confirm: '',
})
const loading = ref(false)

const accessHistory = ref([
  { device: 'Chrome on Windows', ip: '192.168.0.1', time: 'Jul 25, 2025 12:34 PM' },
  { device: 'Safari on iPhone', ip: '192.168.0.2', time: 'Jul 24, 2025 9:15 AM' },
])

const loadProfile = async () => {
  try {
    const res = await api.get('/user')
    profile.value.name = res.data.name
    profile.value.email = res.data.email
  } catch (err) {
    console.error(err)
    useToast().show('Failed to load profile.', 'error')
  }
}

const updateProfile = async () => {
  loading.value = true
  try {
    await api.put('/user', { name: profile.value.name })
    useToast().show('Profile updated.')
  } catch (err) {
    console.error(err)
    useToast().show('Failed to update profile.', 'error')
  } finally {
    loading.value = false
  }
}

const changePassword = async () => {
  loading.value = true
  try {
    await api.put('/user/reset-password', {
      current_password: password.value.current,
      new_password: password.value.new,
      new_password_confirmation: password.value.confirm,
    })
    useToast().show('Password changed. Please log in again.')
    password.value = { current: '', new: '', confirm: '' }
  } catch (err) {
    console.error(err)
    useToast().show('Failed to change password.', 'error')
  } finally {
    loading.value = false
  }
}

const deleteAccount = async () => {
  if (!confirm('Are you sure you want to delete your account? This cannot be undone!')) return
  loading.value = true
  try {
    await api.delete('/user')
    useToast().show('Account deleted.')
    localStorage.removeItem('token')
    window.location.href = '/'
  } catch (err) {
    console.error(err)
    useToast().show('Failed to delete account.', 'error')
  } finally {
    loading.value = false
  }
}

onMounted(loadProfile)
</script>
