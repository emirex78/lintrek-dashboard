<template>
  <button
    @click="exportCsv"
    :disabled="disabled || loading"
    :class="[
      'text-white px-4 py-2 rounded-md flex items-center',
      disabled || loading
        ? 'bg-indigo-400 opacity-60 pointer-events-none'
        : 'bg-indigo-600 hover:bg-indigo-700',
    ]"
  >
    <svg
      class="w-5 h-5 mr-2"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      viewBox="0 0 24 24"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M4 4v16h16V4H4zm4 10l4 4 4-4m-4-6v10"
      />
    </svg>
    <span>{{ loading ? 'Exporting...' : 'Export CSV' }}</span>
  </button>
</template>

<script setup>
import { ref } from 'vue'
import api from '@/services/api'
import useToast from '@/composables/useToast'

const props = defineProps({
  disabled: Boolean,
  filters: {
    type: Object,
    default: () => ({}),
  },
})

const loading = ref(false)

const exportCsv = async () => {
  if (props.disabled || loading.value) return
  loading.value = true

  try {
    const response = await api.get('/export-csv', {
      params: props.filters ?? {},
      responseType: 'blob',
    })

    const blob = new Blob([response.data], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)

    const filename = buildFilename(props.filters)

    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', filename)
    document.body.appendChild(link)
    link.click()
    link.remove()

    window.URL.revokeObjectURL(url)

    useToast().show('CSV exported successfully')
  } catch (error) {
    console.error('❌ Failed to export CSV:', error)
    useToast().show('Failed to export CSV. Please try again.', 'error')
  } finally {
    loading.value = false
  }
}

function buildFilename(filters = {}) {
  const parts = ['analytics']
  if (filters.range) parts.push(`range-${sanitize(filters.range)}`)
  if (filters.device && filters.device !== 'all') parts.push(`device-${sanitize(filters.device)}`)
  if (filters.country && filters.country !== 'all')
    parts.push(`country-${sanitize(filters.country)}`)
  const timestamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')
  return `${parts.join('-')}-${timestamp}.csv`
}

function sanitize(value) {
  return String(value).replace(/[^a-z0-9-_]/gi, '')
}

// toasts are handled by `useToast` composable
</script>
