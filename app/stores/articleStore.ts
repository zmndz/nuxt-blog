import { defineStore } from 'pinia'
import type { Article } from '~/composables/useArticles'

export const useArticleStore = defineStore('articles', () => {
  const articles = ref<Article[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchArticles = async () => {
    loading.value = true
    error.value = null

    try {
      const data = await $fetch<Article[]>('/api/articles')
      articles.value = data
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch articles'
    } finally {
      loading.value = false
    }
  }

  const getAllCategories = () => {
    const categoriesSet = new Set<string>()
    articles.value.forEach(article => {
      article.categories.forEach(category => {
        categoriesSet.add(category)
      })
    })
    return Array.from(categoriesSet)
  }

  const getFeaturedArticles = (count: number = 3) => {
    return articles.value.slice(0, count)
  }

  return {
    articles: readonly(articles),
    loading: readonly(loading),
    error: readonly(error),
    fetchArticles,
    getAllCategories,
    getFeaturedArticles
  }
})
