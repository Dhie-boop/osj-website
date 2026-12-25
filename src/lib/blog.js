import { articles as allArticles, categories } from '../content/blog'

const categoryById = new Map(categories.map((category) => [category.id, category]))

export const categoryName = (id) => categoryById.get(id)?.name ?? 'Uncategorised'
export const isCategory = (id) => categoryById.has(id)

/** Newest first. */
export const sortArticles = (list) => [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export function featuredArticle(list = allArticles) {
  return list.find((article) => article.featured) ?? sortArticles(list)[0] ?? null
}

export function findArticle(slug, list = allArticles) {
  return list.find((article) => article.slug === slug) ?? null
}

/** Same category first, then the newest of the rest. */
export function relatedArticles(article, list = allArticles, limit = 3) {
  const others = sortArticles(list.filter((item) => item.slug !== article.slug))
  const sameCategory = others.filter((item) => item.category === article.category)
  const rest = others.filter((item) => item.category !== article.category)
  return [...sameCategory, ...rest].slice(0, limit)
}
