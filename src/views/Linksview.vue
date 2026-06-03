<template>
  <div class="flex h-screen pt-5 pl-5 pr-5 bg-indigo-50">
    <!-- ✅ Sidebar: now has props & events -->
    <Sidebar
      :isOpen="isOpen"
      :collapsed="collapsed"
      @collapse="collapsed = $event"
      @close="isOpen = false"
    />

    <!-- ✅ Main area -->
    <div class="flex-1 flex flex-col overflow-y-auto">
      <!-- ✅ Navbar: passes toggle event -->
      <Navbar @toggleSidebar="isOpen = !isOpen" />

      <div class="p-6 space-y-6">
        <h1 class="text-2xl font-semibold mb-4">All Your Links</h1>

        <LinksTable :links="links" />

        <div v-if="error" class="text-center text-red-500 mt-4">{{ error }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/services/api'

// ✅ Components
import Sidebar from '@/components/Sidebar.vue'
import Navbar from '@/components/Navbar.vue'
import LinksTable from '@/components/LinksTable.vue'

const links = ref([])
const error = ref(null)
const loading = ref(false)

// ✅ RESPONSIVE Sidebar state
const isOpen = ref(false)
const collapsed = ref(false)

// ✅ Filters
const filters = ref({
  range: '7',
  device: 'all',
  country: 'all',
})

const fetchLinks = async () => {
  loading.value = true
  error.value = null
  try {
    const res = await api.get('/user/links', { params: filters.value })
    links.value = res.data.data
  } catch (err) {
    console.error(err)
    error.value = 'Failed to fetch links.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchLinks)
</script>
