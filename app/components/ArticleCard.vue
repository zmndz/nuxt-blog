<template>
  <article class="bg-white rounded-xl overflow-hidden  border border-gray-300 group">
    <div class="relative overflow-hidden">
      <img
        :src="article.image"
        :alt="article.title"
        class="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
      />
    </div>

    <div class="p-6">
      <span class="text-xs text-gray-500">{{ article.date }}</span>

      <h3 class="text-lg font-bold text-gray-900 mt-2 mb-3 line-clamp-2">
        {{ article.title }}
      </h3>

      <p class="text-sm text-gray-600 mb-4 line-clamp-1">
        {{ article.content }}
      </p>

      <div class="flex items-center justify-between">
        <div class="flex flex-wrap gap-2">
          <span
            v-for="category in article.categories.slice(0, 2)"
            :key="category"
            class="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
          >
            {{ category }}
          </span>
        </div>

        <a
          href="#"
          class="inline-flex items-center gap-2 text-sm text-primary hover:text-primary-hover transition"
        >
          <span>بیشتر بخوانید</span>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
          </svg>
        </a>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import type { Article } from '~/composables/useArticles'

defineProps<{
  article: Article
}>()
</script>
