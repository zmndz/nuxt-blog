<template>
  <div
    v-for="article in featuredArticles"
    :key="article.id"
    class="bg-white rounded-xl overflow-hidden border border-gray-300"
    href="#"
  >
    <a href="#" class="flex justify-start">
      <div class="inline-block w-26 ">
        <img
        :src="article.image"
        :alt="article.title"
        class="w-full h-full object-cover pl-2"
        />
      </div>
      <div>
        <span class="text-xs text-gray-500">{{ article.date }}</span>
        <h4 class="font-bold text-gray-900 mt-2 mb-3 line-clamp-2">
          {{ article.title }}
        </h4>
      </div>
    </a>
  </div>
</template>

<script setup lang="ts">
import type { Article } from '~/composables/useArticles'

defineProps<{
  featuredArticles: Article[]
}>()
</script>
