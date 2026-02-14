import type { Article } from './useArticles'

export const useArticleFilters = () => {
  const filterAndSortArticles = (
    articles: Article[],
    searchQuery: string,
    selectedCategory: string,
    sortBy: 'date' | 'alphabetical'
  ): Article[] => {
    let filtered = [...articles]

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.content.toLowerCase().includes(query)
      )
    }

    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(article =>
        article.categories.includes(selectedCategory)
      )
    }

    if (sortBy === 'alphabetical') {
      filtered.sort((a, b) => a.title.localeCompare(b.title, 'fa'))
    } else if (sortBy === 'date') {
      filtered.sort((a, b) => b.id - a.id)
    }

    return filtered
  }

  const paginateArticles = (
    articles: Article[],
    currentPage: number,
    perPage: number
  ) => {
    const totalPages = Math.ceil(articles.length / perPage)
    const startIndex = (currentPage - 1) * perPage
    const endIndex = startIndex + perPage
    const paginatedArticles = articles.slice(startIndex, endIndex)

    return {
      articles: paginatedArticles,
      totalPages,
      currentPage,
      totalArticles: articles.length
    }
  }

  return {
    filterAndSortArticles,
    paginateArticles
  }
}
