<template>
<div class="flex h-screen pt-10 pl-5 pr-5 bg-gray-100">
    <Sidebar />

    <div class="flex-1 pl-5 pr-5 flex flex-col overflow-y-auto">
      <Navbar />

      <div class="p-4 space-y-6">
        <!-- ✅ Single Link Analytics Chart -->
        <AnalyticsChart :filters="filters" />
      </div>
    </div>
  </div>
</template>

<script setup>
import Sidebar from '../components/Sidebar.vue'
import Navbar from '../components/Navbar.vue'
import AnalyticsChart from './AnalyticsChart.vue'

import { ref } from 'vue'

const filters = ref({
  range: '7',
  device: 'all',
  country: 'all',
})
</script>
