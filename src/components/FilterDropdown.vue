<template>
  <div class="mb-7 bg-white p-6 rounded-xl">
    <label :for="props.id" class="block mb-1 text-sm font-small text-gray-700">{{
      props.label
    }}</label>
    <div class="relative">
      <select
        :id="props.id"
        :value="props.modelValue"
        @change="onChange"
        :aria-label="props.label || props.placeholder || 'filter'"
        class="w-full pr-12 p-3 border border-gray-200 rounded-xl mb-5 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm appearance-none bg-white"
        style="-webkit-appearance: none; -moz-appearance: none; appearance: none"
      >
        <option v-if="props.placeholder" value="">{{ props.placeholder }}</option>
        <option v-for="opt in props.options" :key="opt.value" :value="opt.value">
          {{ opt.label }}
        </option>
      </select>
      <span class="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-400">
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M6 7l4 4 4-4"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  label: { type: String, default: '' },
  options: { type: Array, default: () => [] },
  modelValue: { type: [String, Number, null], default: null },
  id: { type: String, default: () => `filter-${Math.random().toString(36).slice(2, 8)}` },
  placeholder: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue', 'change'])

function onChange(e) {
  const val = e.target.value
  emit('update:modelValue', val)
  emit('change', val)
}
</script>
