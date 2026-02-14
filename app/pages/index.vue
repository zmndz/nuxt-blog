<template>
  <div class="min-h-screen">
    <AppHeader />
    <AppBreadcrumb />

    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <div class="lg:w-80 order-2 lg:order-1 space-y-6">
          <div class="bg-[#edeef0] rounded-xl p-6 border border-gray-200">
            <SidebarSearch
              v-model="searchQuery"
              class="mb-6"
            />
            <SidebarCategories
              :categories="articleStore.getAllCategories()"
              :selectedCategory="selectedCategory"
              @selectCategory="handleCategorySelect"
            />
          </div>
          <SidebarFeatured
            :featuredArticles="articleStore.getFeaturedArticles(3)"
          />
        </div>

        <div class="flex-1 order-1 lg:order-2">
          <div class="flex items-center justify-between mb-6">
            <h1 class="text-2xl font-bold text-gray-900">مقالات</h1>

            <div class="flex items-center gap-4">
              <select
                v-model="sortBy"
                class="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-primary"
              >
                <option value="date">جدیدترین مقالات</option>
                <option value="alphabetical">مرتب‌سازی الفبایی</option>
              </select>
            </div>
          </div>

          <div v-if="articleStore.loading" class="text-center py-12">
            <p class="text-gray-500">در حال بارگذاری...</p>
          </div>

          <div v-else-if="paginatedResult.articles.length === 0" class="text-center py-12">
            <p class="text-gray-500">هیچ مقاله‌ای یافت نشد</p>
          </div>

          <div v-else class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            <ArticleCard
              v-for="article in paginatedResult.articles"
              :key="article.id"
              :article="article"
            />
          </div>

          <AppPagination
            :currentPage="currentPage"
            :totalPages="paginatedResult.totalPages"
            @changePage="handlePageChange"
          />
        </div>
      </div>
    </div>

    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const { filterAndSortArticles, paginateArticles } = useArticleFilters()
const articleStore = useArticleStore()

const searchQuery = ref('')
const selectedCategory = ref('all')
const sortBy = ref<'date' | 'alphabetical'>('date')
const currentPage = ref(1)
const perPage = 6

onMounted(() => {
  articleStore.fetchArticles()
})

const filteredArticles = computed(() => {
  return filterAndSortArticles(
    articleStore.articles,
    searchQuery.value,
    selectedCategory.value,
    sortBy.value
  )
})

const paginatedResult = computed(() => {
  return paginateArticles(
    filteredArticles.value,
    currentPage.value,
    perPage
  )
})

const handleCategorySelect = (category: string) => {
  selectedCategory.value = category
  currentPage.value = 1
}

const handlePageChange = (page: number) => {
  currentPage.value = page
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch([searchQuery, sortBy], () => {
  currentPage.value = 1
})
</script>
