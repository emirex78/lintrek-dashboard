<template>
  <div class="bg-white p-4 w-full rounded-xl hover:shadow-md transition-shadow">
    <div class="flex items-center">
      <div v-if="$slots.icon" class="mr-3 flex-shrink-0"><slot name="icon" /></div>
      <div class="flex-1">
        <h3 class="text-gray-500 text-sm tracking-wide uppercase">{{ props.label }}</h3>
        <div class="flex items-baseline justify-between">
          <p class="text-2xl font-bold">{{ displayValue }}</p>
          <div v-if="props.trend !== null" class="ml-3 text-sm font-medium" :class="trendClass">
            <svg
              v-if="props.trend > 0"
              class="inline-block mr-1"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 19V6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M5 12l7-7 7 7"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <svg
              v-else
              class="inline-block mr-1"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 5v13"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M19 12l-7 7-7-7"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            {{ Math.abs(props.trend) }}%
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: { type: String, default: '' },
  value: { type: [String, Number, null], default: null },
  formatter: { type: Function, default: null },
  trend: { type: Number, default: null },
})

const displayValue = computed(() => {
  if (props.formatter && typeof props.formatter === 'function') {
    return props.formatter(props.value)
  }
  if (typeof props.value === 'number') return props.value.toLocaleString()
  return props.value ?? ''
})

const trendClass = computed(() => {
  if (props.trend === null) return ''
  return props.trend > 0 ? 'text-emerald-600' : 'text-rose-600'
})
</script>
