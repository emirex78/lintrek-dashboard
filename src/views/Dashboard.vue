<template>
  <div class="flex min-h-screen bg-indigo-50">
    <!-- ✅ Sidebar always left -->
    <Sidebar
      :isOpen="isOpen"
      :collapsed="collapsed"
      @collapse="collapsed = $event"
      @close="isOpen = false"
    />

    <!-- ✅ Main container: holds navbar + page content -->
    <div class="flex-1 px-6 flex flex-col overflow-y-auto">
      <!-- ✅ Navbar inside main -->
      <Navbar @toggleSidebar="isOpen = !isOpen" />

      <!-- ✅ Page content -->
      <main class="pt-12 px-6 flex-1 space-y-7">
        <!-- Shortener Form -->
        <UrlShortenerForm @created="applyFilters" />

        <!-- Filters -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FilterDropdown label="Date Range" :options="dateOptions" v-model="filters.range" />
          <FilterDropdown label="Device" :options="deviceOptions" v-model="filters.device" />
          <FilterDropdown label="Country" :options="countryOptions" v-model="filters.country" />
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Total Links" :value="stats.totalLinks" />
          <StatCard label="Total Clicks" :value="stats.totalClicks" />
          <StatCard label="Recent Activity" :value="stats.recentActivity" />
        </div>

        <!-- Links Table -->
        <div class="flex justify-between items-center mt-6">
          <h2 class="text-lg font-semibold text-slate-800 flex items-center">
            Your Links
            <svg
              v-if="loading"
              class="animate-spin ml-3 h-5 w-5 text-indigo-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              ></path>
            </svg>
          </h2>
          <ExportCsvButton :disabled="loading || links.length === 0" :filters="filters" />
        </div>

        <div class="mt-4">
          <div v-if="loading" class="space-y-3">
            <div class="h-12 bg-slate-100 rounded-lg animate-pulse"></div>
            <div class="h-12 bg-slate-100 rounded-lg animate-pulse"></div>
            <div class="h-12 bg-slate-100 rounded-lg animate-pulse"></div>
          </div>

          <div v-else>
            <LinksTable :links="links" :limit="5" />

            <div v-if="!loading && links.length === 0" class="text-center text-slate-600 mt-6">
              <p class="mb-2">No links yet. Create your first short link above.</p>
            </div>

            <div v-if="error" class="text-center text-red-600 mt-4">{{ error }}</div>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, onUnmounted } from 'vue'

import Sidebar from '../components/Sidebar.vue'
import Navbar from '../components/Navbar.vue'
import UrlShortenerForm from '../components/UrlShortenerForm.vue'
import FilterDropdown from '../components/FilterDropdown.vue'
import StatCard from '../components/StatCard.vue'
import ExportCsvButton from '../components/ExportCsvButton.vue'
import LinksTable from '../components/LinksTable.vue'
import api from '@/services/api'

const filters = ref({
  range: '7',
  device: 'all',
  country: 'all',
})

const stats = ref({
  totalLinks: 0,
  totalClicks: 0,
  recentActivity: 0,
})

const links = ref([])
const loading = ref(false)
const error = ref(null)

const fetchLinks = async () => {
  const res = await api.get('/user/links', { params: filters.value })
  links.value = res.data.data
}

const fetchStats = async () => {
  const res = await api.get('/user/dashboard-stats', { params: filters.value })
  stats.value = {
    totalLinks: res.data.totalLinks,
    totalClicks: res.data.totalClicks,
    recentActivity: res.data.recentActivity,
  }
}

const applyFilters = async () => {
  loading.value = true
  error.value = null
  try {
    await Promise.all([fetchLinks(), fetchStats()])
  } catch (err) {
    error.value = err.response?.data?.message || err.message || 'Failed to load data.'
  } finally {
    loading.value = false
  }
}

// Auto-apply filters with debounce when user changes filter controls
let debounceTimer = null
watch(
  filters,
  () => {
    if (debounceTimer) clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      applyFilters()
    }, 450)
  },
  { deep: true },
)

onUnmounted(() => {
  if (debounceTimer) clearTimeout(debounceTimer)
})

onMounted(applyFilters)

const dateOptions = [
  { value: '7', label: 'Last 7 Days' },
  { value: '30', label: 'Last 30 Days' },
  { value: '90', label: 'Last 90 Days' },
]

const deviceOptions = [
  { value: 'all', label: 'All Devices' },
  { value: 'mobile', label: 'Mobile' },
  { value: 'desktop', label: 'Desktop' },
]

const countryOptions = [
  { value: 'all', label: 'All Countries' },
  { value: 'NG', label: 'Nigeria' },
  { value: 'US', label: 'United States' },
  { value: 'GB', label: 'United Kingdom' },
]

const isOpen = ref(false)
const collapsed = ref(false)

// sidebarMargin removed (unused)
</script>
