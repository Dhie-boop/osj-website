import { useParams } from 'react-router'
import ArticleLayout from '../components/blog/ArticleLayout'
import { articles as publishedArticles } from '../content/blog'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { findArticle, relatedArticles } from '../lib/blog'
import NotFoundPage from './NotFoundPage'

export default function ArticlePage({ articles = publishedArticles }) {
  const { slug } = useParams()
  const article = findArticle(slug, articles)
  useDocumentTitle(article ? article.title : 'Article not found')

  if (!article) {
    return (
      <NotFoundPage
        title="Article not found"
        description="This article does not exist or has not been published yet."
        action={{ to: '/blog', label: 'Back to the blog' }}
      />
    )
  }

  const url = typeof window !== 'undefined' ? window.location.href : `/blog/${article.slug}`
  return <ArticleLayout article={article} related={relatedArticles(article, articles)} url={url} />
}
