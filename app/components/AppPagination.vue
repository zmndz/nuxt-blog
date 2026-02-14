<template>
  <nav class="flex items-center justify-center gap-2 mt-12" v-if="totalPages > 1">
    <button
      @click="$emit('changePage', 1)"
      :disabled="currentPage === 1"
      class="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      <svg class="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/>
      </svg>
    </button>

    <button
      @click="$emit('changePage', currentPage - 1)"
      :disabled="currentPage === 1"
      class="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      <svg class="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
      </svg>
    </button>

    <button
      v-for="page in visiblePages"
      :key="page"
      @click="page !== '...' && $emit('changePage', page as number)"
      :class="[
        'w-10 h-10 flex items-center justify-center rounded-lg border transition',
        page === currentPage
          ? 'bg-primary text-white border-primary'
          : 'border-gray-300 text-gray-700 hover:bg-gray-50',
        page === '...' && 'cursor-default hover:bg-transparent'
      ]"
    >
      {{ page }}
    </button>

    <button
      @click="$emit('changePage', currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
      </svg>
    </button>

    <button
      @click="$emit('changePage', totalPages)"
      :disabled="currentPage === totalPages"
      class="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
    >
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/>
      </svg>
    </button>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{
  currentPage: number
  totalPages: number
}>()

defineEmits<{
  changePage: [page: number]
}>()

const visiblePages = computed(() => {
  const pages: (number | string)[] = []
  const delta = 1

  if (props.totalPages <= 7) {
    for (let i = 1; i <= props.totalPages; i++) {
      pages.push(i)
    }
    return pages
  }

  pages.push(1)

  if (props.currentPage > delta + 2) {
    pages.push('...')
  }

  const start = Math.max(2, props.currentPage - delta)
  const end = Math.min(props.totalPages - 1, props.currentPage + delta)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (props.currentPage < props.totalPages - delta - 1) {
    pages.push('...')
  }

  pages.push(props.totalPages)

  return pages
})
</script>
