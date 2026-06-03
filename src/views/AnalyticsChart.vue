<template>
  <div class="flex h-screen pt-10 pl-5 pr-5 bg-gray-100">
    <Sidebar />

    <div class="flex-1 pl-5 pr-5 flex flex-col overflow-y-auto">
      <Navbar />
  <div class="p-6 space-y-8">
    <h2 class="text-xl font-semibold mb-4">Link Analytics</h2>

    <div v-if="loading" class="text-gray-600">Loading analytics...</div>
    <div v-else-if="error" class="text-red-500">{{ error }}</div>

    <div v-else class="space-y-8">
      <div class="bg-white p-4 rounded shadow">
        <p class="mb-2"><strong>Short URL:</strong> {{ analytics.short_url }}</p>
        <p class="mb-2"><strong>Original URL:</strong> {{ analytics.original_url }}</p>
        <p class="mb-2"><strong>Total Clicks:</strong> {{ analytics.total_clicks }}</p>
      </div>

      <!-- ✅ Responsive grid for charts -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Top Links -->
        <div class="bg-white p-4 rounded shadow">
          <h3 class="text-lg font-bold mb-2">Top Links</h3>
          <canvas ref="topLinksChartRef" class="w-full"></canvas>
        </div>
        <!-- Clicks Over Time -->
        <div class="bg-white p-4 rounded shadow">
          <h3 class="text-lg font-bold mb-2">Clicks Over Time (Weekly)</h3>
          <canvas ref="timeChartRef" class="w-full"></canvas>
        </div>

        <!-- Clicks By Device -->
        <div class="bg-white p-4 rounded shadow">
          <h3 class="text-lg font-bold mb-2">Clicks By Device</h3>
          <canvas ref="deviceChartRef" class="w-full"></canvas>
        </div>

        <!-- Clicks By Country -->
        <div class="bg-white p-4 rounded shadow">
          <h3 class="text-lg font-bold mb-2">Clicks By Country</h3>
          <canvas ref="countryChartRef" class="w-full"></canvas>
        </div>

        
      </div>
    </div>
  </div>
    </div>
  </div>
</template>



<script setup>
import { ref, onMounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import Chart from 'chart.js/auto'
import api from '@/services/api'
import Sidebar from '../components/Sidebar.vue'
import Navbar from '../components/Navbar.vue'

// Props
const props = defineProps({
  filters: Object,
})

// ✅ Pull short_url from route
const route = useRoute()
const short_url = route.params.short_url

const loading = ref(true)
const error = ref('')
const analytics = ref({})

// Chart refs
const timeChartRef = ref(null)
const deviceChartRef = ref(null)
const countryChartRef = ref(null)
const topLinksChartRef = ref(null)

const charts = ref([])

const fetchAnalytics = async () => {
  loading.value = true
  error.value = ''
  try {
    const res = await api.get(`/user/links/${short_url}/analytics`, {
      params: props.filters,
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
    analytics.value = res.data
    console.log('Fetched analytics:', res.data)
  } catch (err) {
    console.error(err)
    error.value = 'Failed to load analytics.'
  } finally {
    loading.value = false
    await nextTick() // Ensure DOM is updated before rendering charts
  }
  renderCharts()
}

const renderCharts = () => {
  destroyCharts()
  renderTimeChart()
  renderDeviceChart()
  renderCountryChart()
  renderTopLinksChart()
}

const destroyCharts = () => {
  charts.value.forEach(chart => chart.destroy())
  charts.value = []
}

const renderTimeChart = () => {
  if (!timeChartRef.value) return

  const labels = analytics.value.clicks_over_time?.map(item => item.week) || []
  const data = analytics.value.clicks_over_time?.map(item => item.clicks) || []

  console.log('Time chart labels:', labels)
  console.log('Time chart data:', data)

  // ✅ If there's only 1 data point, use 'bar' instead of 'line'
  const chartType = labels.length <= 1 ? 'bar' : 'line'

  const chart = new Chart(timeChartRef.value, {
    type: chartType,
    data: {
      labels,
      datasets: [{
        label: 'Weekly Clicks',
        data,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        tension: 0.3,
        fill: chartType === 'line',
      }],
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: true,
        },
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Week'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Clicks'
          },
          beginAtZero: true
        }
      }
    },
  })

  charts.value.push(chart)
}


const renderDeviceChart = () => {
  if (!deviceChartRef.value) return

  const labels = analytics.value.clicks_by_device?.map(item => item.device) || []
  const data = analytics.value.clicks_by_device?.map(item => item.clicks) || []

  const chart = new Chart(deviceChartRef.value, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        label: 'Clicks By Device',
        data,
        backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
      }],
    },
    options: {
      responsive: true,
    },
  })
  charts.value.push(chart)
}

const renderCountryChart = () => {
  if (!countryChartRef.value) return

  const labels = analytics.value.clicks_by_country?.map(item => item.country) || []
  const data = analytics.value.clicks_by_country?.map(item => item.clicks) || []

  const chart = new Chart(countryChartRef.value, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Clicks By Country',
        data,
        backgroundColor: '#3B82F6',
      }],
    },
    options: {
      responsive: true,
    },
  })
  charts.value.push(chart)
}

const renderTopLinksChart = () => {
  if (!topLinksChartRef.value) return

  const labels = analytics.value.top_links?.map(item => item.short_url) || []
  const data = analytics.value.top_links?.map(item => item.clicks) || []

  const chart = new Chart(topLinksChartRef.value, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Top Links by Clicks',
        data,
        backgroundColor: '#10B981',
      }],
    },
    options: {
      responsive: true,
    },
  })
  charts.value.push(chart)
}

onMounted(fetchAnalytics)

watch(() => props.filters, () => {
  fetchAnalytics()
}, { deep: true })
</script>

<style scoped>
canvas {
  height: 400px;
}
</style>