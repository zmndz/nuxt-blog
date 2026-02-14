<template>
  <header class="bg-white border-b border-gray-200">
    <div class="container mx-auto px-4">
      <div class="flex items-center justify-between py-4 border-b border-b-gray-300">
        <button class="hidden lg:block bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-full text-sm transition">
          نوبت رزرو کنید
        </button>

        <NuxtLink to="/" class="flex items-center gap-3">
          <div class="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8 10a1 1 0 112 0v3a1 1 0 11-2 0v-3zm1-4a1 1 0 110 2 1 1 0 010-2z"/>
            </svg>
          </div>
          <div class="text-right">
            <div class="text-xl font-bold text-gray-900">پلنووین</div>
            <div class="text-xs text-gray-500">نوبت دهی به سبک نوین</div>
          </div>
        </NuxtLink>

        <div class="flex items-center gap-4">
          <button class="lg:hidden p-2 text-gray-700">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </div>
      <div class="flex items-center justify-center py-4">
        <nav class="hidden lg:flex items-center gap-8">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.text"
            :to="link.href"
            class="text-sm text-gray-700 hover:text-gray-900 transition"
          >
            {{ link.text }}
          </NuxtLink>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
const navLinks = [
  { text: 'خانه', href: '/' },
  { text: 'خدمات ما', href: '#' },
  { text: 'نظرات و امتیازات', href: '#' },
  { text: 'درباره ما', href: '#' },
  { text: 'اخبار و اطلاعیه ها', href: '#' },
  { text: 'تماس با ما', href: '#' }
]
</script>
