<template>
  <header class="flex justify-between items-center mx-6 bg-white px-8 py-4 rounded-2xl my-3">
    <!-- ✅ Brand & Title -->
    <div>
      <h1 class="text-2xl font-bold text-gray-800">Dashboard</h1>
      <p class="text-sm text-gray-500">Welcome back, {{ userName }}</p>
    </div>

    <!-- ✅ Actions -->
    <div class="flex items-center gap-4">
      <!-- ✅ Mobile Sidebar Toggle -->
      <button
        @click="$emit('toggleSidebar')"
        class="sm:hidden text-indigo-600"
      >
        <font-awesome-icon icon="bars" class="text-2xl" />
      </button>

      <!-- ✅ Logout Button -->
      <button
        @click="logout"
        class="flex items-center gap-x-2 px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-600 transition"
      >
        <font-awesome-icon icon="arrow-right-from-bracket" />
        <span class="hidden sm:inline">Logout</span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// ✅ Get username from localStorage
const userName = ref('')

onMounted(() => {
  userName.value = localStorage.getItem('userName') || 'User'
})

// ✅ Logout clears localStorage & redirects
const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('userName')
  window.location.href = 'http://linktrek.test:5174'
}
</script>
