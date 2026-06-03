<template>
  <div class="bg-white p-5 rounded-3xl mt-6 shadow-sm ring-1 ring-slate-200">
    <!-- ✅ Header + search -->
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-5">
      <div>
        <h2 class="text-lg font-semibold text-slate-900">Your Links</h2>
        <p class="text-sm text-slate-500 mt-1">Manage and track your short links in one place.</p>
      </div>

      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search links..."
        class="border border-slate-300 rounded-full px-4 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent w-full sm:w-auto"
      />
    </div>

    <!-- ✅ Table for desktop -->
    <div class="overflow-x-auto hidden sm:block max-h-[calc(100vh-20rem)]">
      <table class="w-full table-auto min-w-[640px] text-sm">
        <thead>
          <tr class="bg-slate-50 text-left text-xs uppercase tracking-[0.08em] text-slate-500">
            <th class="p-3 whitespace-nowrap">Short URL</th>
            <th class="p-3 whitespace-nowrap">Original URL</th>
            <th class="p-3 whitespace-nowrap">Clicks</th>
            <th class="p-3 whitespace-nowrap">Created</th>
            <th class="p-3 whitespace-nowrap">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="link in limitedLinks"
            :key="link.id"
            class="border-t hover:bg-slate-50 text-slate-700"
          >
            <td class="p-3 whitespace-nowrap align-top">
              <a
                :href="`https://linktrek.test/t/${link.short_url}`"
                target="_blank"
                class="text-indigo-600 hover:underline break-all font-medium"
              >
                {{ link.short_url }}
              </a>
            </td>

            <td class="p-3 max-w-[28rem] break-words text-slate-600">
              {{ link.original_url }}
            </td>

            <td class="p-3 whitespace-nowrap text-slate-600">{{ link.clicks_count ?? 0 }}</td>

            <td class="p-3 whitespace-nowrap text-slate-600">{{ formatDate(link.created_at) }}</td>

            <td class="p-3 whitespace-nowrap space-x-2">
              <button
                @click="copyLink(link)"
                class="px-3 py-1 text-sm rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
              >
                Copy
              </button>
              <button
                @click="goToAnalytics(link)"
                class="px-3 py-1 text-sm rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                Analytics
              </button>
              <button
                @click="deleteLink(link)"
                class="px-3 py-1 text-sm rounded-full bg-red-500 text-white hover:bg-red-600 transition"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- ✅ Cards for mobile -->
    <div class="flex flex-col gap-4 sm:hidden">
      <div
        v-for="link in limitedLinks"
        :key="link.id"
        class="border border-slate-200 rounded-3xl p-4 shadow-sm bg-slate-50"
      >
        <div class="mb-3">
          <div class="flex items-center justify-between gap-4">
            <span class="text-xs font-semibold uppercase text-slate-500">Short URL</span>
            <span class="text-sm text-slate-700 font-medium"
              >{{ link.clicks_count ?? 0 }} clicks</span
            >
          </div>
          <a
            :href="`https://linktrek.test/t/${link.short_url}`"
            target="_blank"
            class="block mt-2 text-indigo-600 break-words font-medium hover:underline"
          >
            {{ link.short_url }}
          </a>
        </div>

        <div class="mb-3">
          <span class="text-xs font-semibold uppercase text-slate-500">Original URL</span>
          <p class="mt-1 text-sm text-slate-600 break-words">{{ link.original_url }}</p>
        </div>

        <div class="mb-4 flex items-center justify-between text-sm text-slate-600">
          <span class="font-medium">Created</span>
          <span>{{ formatDate(link.created_at) }}</span>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            @click="copyLink(link)"
            class="px-3 py-2 text-sm rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition"
          >
            Copy
          </button>
          <button
            @click="goToAnalytics(link)"
            class="px-3 py-2 text-sm rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            Analytics
          </button>
          <button
            @click="deleteLink(link)"
            class="px-3 py-2 text-sm rounded-full bg-red-500 text-white hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>

    <div v-if="filteredLinks.length === 0" class="text-gray-500 text-center mt-4">
      No links found.
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'
import useToast from '@/composables/useToast'

const props = defineProps({
  links: {
    type: Array,
    default: () => [],
  },
  limit: {
    type: Number,
    default: null,
  },
})

const router = useRouter()
const searchQuery = ref('')

const filteredLinks = computed(() => {
  if (!searchQuery.value) return props.links
  const query = searchQuery.value.toLowerCase()
  return props.links.filter(
    (link) =>
      link.short_url.toLowerCase().includes(query) ||
      link.original_url.toLowerCase().includes(query),
  )
})

const limitedLinks = computed(() => {
  if (props.limit) {
    return filteredLinks.value.slice(0, props.limit)
  }
  return filteredLinks.value
})

const copyLink = (link) => {
  const url = `https://linktrek.test/t/${link.short_url}`
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(url)
      .then(() => useToast().show('Link copied!'))
      .catch(() => useToast().show('Failed to copy link', 'error'))
  } else {
    fallbackCopyTextToClipboard(url)
  }
}

const fallbackCopyTextToClipboard = (text) => {
  const textArea = document.createElement('textarea')
  textArea.value = text
  textArea.style.position = 'fixed'
  document.body.appendChild(textArea)
  textArea.focus()
  textArea.select()
  try {
    document.execCommand('copy')
    useToast().show('Link copied!')
  } catch {
    useToast().show('Copy failed.', 'error')
  }
  document.body.removeChild(textArea)
}

const goToAnalytics = (link) => {
  router.push({ name: 'Analytics', params: { short_url: link.short_url } })
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

const deleteLink = async (link) => {
  if (!confirm(`Are you sure you want to delete "${link.short_url}"?`)) return

  try {
    await api.delete(`/urls/${link.id}`)
    const index = props.links.findIndex((l) => l.id === link.id)
    if (index !== -1) props.links.splice(index, 1)
    useToast().show('Link deleted successfully')
  } catch (error) {
    useToast().show(error.response?.data?.message || 'Failed to delete link.', 'error')
  }
}
</script>
