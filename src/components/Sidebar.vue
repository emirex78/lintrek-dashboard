<template>
  <!-- ✅ Backdrop for mobile -->
  <div
    v-if="isMobile && isOpen"
    @click="$emit('close')"
    class="fixed inset-0 bg-black/40 z-40"
  ></div>

  <!-- ✅ Sidebar -->
  <aside
    :class="[
      // Common styles
      'bg-white flex flex-col transition-transform duration-300 z-50 shadow transform overflow-y-auto',

      // ✅ Desktop sticky
      !isMobile && 'sticky top-6 h-[calc(100vh-3rem)] ml-6 rounded-2xl',

      // ✅ Desktop width
      !isMobile && (collapsed ? 'w-20' : 'w-60'),

      // ✅ Mobile slide-in drawer (partial)
      isMobile && 'fixed top-0 left-0 h-full w-64 rounded-r-2xl',

      // ✅ Slide away if closed
      isMobile && !isOpen && '-translate-x-full',
    ]"
  >
    <!-- ✅ Brand + Toggles -->
    <div class="flex items-center justify-between px-4 py-6 border-b border-slate-200">
      <span class="text-2xl font-extrabold text-indigo-600">
        {{ collapsed && !isMobile ? 'LT' : 'LinkTrek' }}
      </span>

      <!-- Desktop collapse toggle -->
      <button
        v-if="!isMobile"
        @click="$emit('collapse', !collapsed)"
        class="bg-indigo-600 text-white shadow rounded-full p-2 hover:bg-indigo-700 transition"
      >
        <font-awesome-icon :icon="collapsed ? 'angles-right' : 'angles-left'" />
      </button>

      <!-- Mobile close button -->
      <button v-if="isMobile" @click="$emit('close')" class="text-slate-600 p-2">
        <font-awesome-icon icon="times" class="text-2xl" />
      </button>
    </div>

    <!-- ✅ Nav Links -->
    <nav class="flex flex-col gap-1 px-4 py-12">
      <router-link
        to="/dashboard"
        class="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-indigo-600 hover:text-white transition"
        active-class="bg-indigo-600 text-white font-semibold"
      >
        <font-awesome-icon icon="chart-bar" />
        <span v-if="!collapsed">Dashboard</span>
      </router-link>

      <router-link
        to="/user/links"
        class="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-indigo-600 hover:text-white transition"
        active-class="bg-indigo-600 text-white font-semibold"
      >
        <font-awesome-icon icon="link" />
        <span v-if="!collapsed">Links</span>
      </router-link>

      <router-link
        to="/subscription"
        class="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-indigo-600 hover:text-white transition"
        active-class="bg-indigo-600 text-white font-semibold"
      >
        <font-awesome-icon icon="credit-card" />
        <span v-if="!collapsed">Upgrade</span>
      </router-link>

      <router-link
        to="/settings"
        class="flex items-center gap-3 px-3 py-3 rounded-lg text-gray-700 hover:bg-indigo-600 hover:text-white transition"
        active-class="bg-indigo-600 text-white font-semibold"
      >
        <font-awesome-icon icon="cog" />
        <span v-if="!collapsed">Settings</span>
      </router-link>
    </nav>

    <!-- ✅ Footer -->
    <div v-if="!collapsed && !isMobile" class="mt-auto pt-10 px-4 text-xs text-gray-400">
      © 2026 LinkTrek
    </div>
  </aside>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  isOpen: Boolean,
  collapsed: Boolean,
})

const emit = defineEmits(['close', 'collapse'])

const isMobile = ref(false)
const mediaQuery = window.matchMedia('(max-width: 639px)')

const updateIsMobile = (event) => {
  isMobile.value = event?.matches ?? mediaQuery.matches
}

onMounted(() => {
  updateIsMobile(mediaQuery)

  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', updateIsMobile)
  } else {
    mediaQuery.addListener(updateIsMobile)
  }
})

onUnmounted(() => {
  if (mediaQuery.removeEventListener) {
    mediaQuery.removeEventListener('change', updateIsMobile)
  } else {
    mediaQuery.removeListener(updateIsMobile)
  }
})
</script>
