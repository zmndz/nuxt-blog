<template>
  <div>
    <ul class="space-y-3">
      <li>
        <button
          @click="$emit('selectCategory', 'all')"
          :class="[
            'w-full text-right px-3 py-2 rounded-lg text-sm transition flex items-center justify-between',
            selectedCategory === 'all'
              ? 'bg-primary text-white'
              : 'hover:bg-gray-100 text-gray-700'
          ]"
        >
          <span>همه مقالات</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
      </li>
      <li v-for="category in categories" :key="category">
        <button
          @click="$emit('selectCategory', category)"
          :class="[
            'w-full text-right px-3 py-2 rounded-lg text-sm transition flex items-center justify-between',
            selectedCategory === category
              ? 'bg-primary text-white'
              : 'hover:bg-gray-100 text-gray-700'
          ]"
        >
          <span>{{ category }}</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  categories: string[]
  selectedCategory: string
}>()

defineEmits<{
  selectCategory: [category: string]
}>()
</script>
