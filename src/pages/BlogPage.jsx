import { useSearchParams } from 'react-router'
import BlogGrid from '../components/blog/BlogGrid'
import CategoryFilter from '../components/blog/CategoryFilter'
import FeaturedArticle from '../components/blog/FeaturedArticle'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import PageHero from '../components/common/PageHero'
import Section from '../components/common/Section'
import { articles as publishedArticles, blogContent, categories } from '../content/blog'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { categoryName, featuredArticle, isCategory, sortArticles } from '../lib/blog'

export default function BlogPage({ articles = publishedArticles }) {
  useDocumentTitle('Blog')
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('category')
  const activeCategory = isCategory(requested) ? requested : null

  const featured = featuredArticle(articles)
  const sorted = sortArticles(articles)
  const listed = activeCategory
    ? sorted.filter((article) => article.category === activeCategory)
    : sorted.filter((article) => article.slug !== featured?.slug)

  const counts = { all: articles.length }
  for (const article of articles) counts[article.category] = (counts[article.category] ?? 0) + 1

  const changeCategory = (id) => {
    setSearchParams(id ? { category: id } : {}, { preventScrollReset: true })
  }

  const { hero } = blogContent

  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} description={hero.description} />

      {featured && !activeCategory && (
        <section aria-label="Featured article" className="pb-6">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
            <FeaturedArticle article={featured} />
          </div>
        </section>
      )}

      <Section id="articles" labelledBy="articles-title" className="!pt-14">
        <div className="flex flex-col gap-6">
          <h2 id="articles-title" className="text-3xl font-bold tracking-tight">
            {activeCategory ? categoryName(activeCategory) : 'Latest articles'}
          </h2>
          <CategoryFilter categories={categories} active={activeCategory} counts={counts} onChange={changeCategory} />
        </div>

        <div className="mt-10" aria-live="polite">
          {listed.length > 0 ? (
            <BlogGrid articles={listed} />
          ) : articles.length === 0 ? (
            <EmptyState
              label="No articles yet"
              title="The first articles are being written"
              description="Tutorials, community updates and stories from the open-source community will be published here. Interested in writing for the blog? Technical writers are welcome in the community."
            >
              <Button to="/community#join" size="sm" variant="secondary">
                Join as a contributor
              </Button>
            </EmptyState>
          ) : (
            <EmptyState
              label="Nothing in this category yet"
              title={`No ${activeCategory ? categoryName(activeCategory) : ''} articles have been published yet`}
              description="Try another category, or view all articles."
            >
              <Button size="sm" variant="secondary" onClick={() => changeCategory(null)}>
                View all articles
              </Button>
            </EmptyState>
          )}
        </div>
      </Section>
    </>
  )
}
