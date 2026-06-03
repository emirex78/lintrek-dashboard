<template>
  <form @submit.prevent="shortenUrl" class="bg-white p-6 rounded-xl mb-8">
    <h2 class="text-2xl font-bold text-slate-800 mb-4">Quick Shorten</h2>
    <div class="flex flex-col sm:flex-row gap-3 sm:gap-4">
      <input
        v-model="url"
        type="url"
        required
        placeholder="Paste a long URL..."
        class="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring focus:border-indigo-600"
      />
      <button
        type="submit"
        :disabled="isLoading"
        class="bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {{ isLoading ? 'Shortening...' : 'Shorten link' }}
      </button>
    </div>
    <p v-if="errorMsg" class="text-red-600 text-sm mt-2">{{ errorMsg }}</p>

    <!-- Modal -->
    <transition name="fade">
      <div
        v-if="shortUrl"
        class="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50 px-4"
        @click.self="closeModal"
      >
        <div class="bg-white rounded-xl p-6 w-full max-w-md shadow-xl text-center space-y-4">
          <font-awesome-icon icon="fa-circle-check" class="text-green-400 text-6xl animate-pulse" />
          <h3 class="text-xl font-bold text-slate-800">Your link is ready 😊</h3>

          <!-- Make the URL break gracefully or scroll -->
          <div class="overflow-x-auto">
            <a :href="shortUrl" target="_blank" class="text-indigo-600 break-all inline-block">
              {{ shortUrl }}
            </a>
          </div>

          <!-- Responsive buttons -->
          <div class="flex flex-col sm:flex-row justify-center gap-3">
            <button
              @click="copyToClipboard"
              class="px-1 py-2 bg-indigo-700 text-white rounded hover:bg-indigo-600 flex-1"
            >
              Copy Link
            </button>
            <button
              @click="closeModal"
              class="px-1 py-2 bg-slate-600 text-white rounded hover:bg-slate-700 flex-1"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </transition>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import api from '@/services/api'
import useToast from '@/composables/useToast'

const url = ref('')
const shortUrl = ref('')
const errorMsg = ref('')
const isLoading = ref(false)

const emit = defineEmits(['created'])

const shortenUrl = async () => {
  isLoading.value = true
  errorMsg.value = ''
  try {
    const res = await api.post('/urls', { original_url: url.value })
    shortUrl.value = `https://linktrek.test/t/${res.data.short_url}`
    emit('created')
    url.value = ''
  } catch (err) {
    console.error(err)
    errorMsg.value = err.response?.data?.message || 'Failed to shorten the URL.'
  } finally {
    isLoading.value = false
  }
}

const copyToClipboard = async () => {
  const textToCopy = shortUrl.value

  if (!textToCopy) {
    useToast().show('Nothing to copy — no short URL found.', 'error')
    return
  }

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(textToCopy)
      useToast().show('Copied to clipboard')
    } catch (err) {
      console.error('Clipboard API failed:', err)
      fallbackCopyText(textToCopy)
    }
  } else {
    fallbackCopyText(textToCopy)
  }
}

const fallbackCopyText = (text) => {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'absolute'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)

  textarea.select()
  try {
    document.execCommand('copy')
    useToast().show('Copied to clipboard')
  } catch (err) {
    console.error('Fallback copy failed:', err)
    useToast().show('Fallback copy failed.', 'error')
  } finally {
    document.body.removeChild(textarea)
  }
}

const closeModal = () => {
  shortUrl.value = ''
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
