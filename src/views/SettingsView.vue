<!-- SettingsView.vue -->
<template>
  <div class="flex min-h-screen bg-indigo-50">
    <Sidebar
      :isOpen="isOpen"
      :collapsed="collapsed"
      @collapse="collapsed = $event"
      @close="isOpen = false"
    />

    <div class="flex-1 px-6 flex flex-col overflow-y-auto">
      <main class="pt-12 px-6 flex-1">
        <h1 class="text-3xl font-bold text-center mt-8 p-6 text-slate-800">Account Settings</h1>
        <div>
          <ProfileView />
          <!-- Then your settings forms below -->
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from '../components/Sidebar.vue'
import ProfileView from './ProfileView.vue'

const isOpen = ref(false)
const collapsed = ref(false)
</script>
