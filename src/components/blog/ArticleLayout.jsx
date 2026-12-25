import { Link } from 'react-router'
import { categoryName } from '../../lib/blog'
import Container from '../common/Container'
import ArticleBody from './ArticleBody'
import ArticleCover from './ArticleCover'
import ArticleMeta from './ArticleMeta'
import BlogGrid from './BlogGrid'
import ShareLinks from './ShareLinks'

/** Reusable layout for a single article. */
export default function ArticleLayout({ article, related, url }) {
  return (
    <article aria-labelledby="article-title">
      <header className="pt-12 pb-10 sm:pt-16">
        <Container className="max-w-4xl">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <li>
                <Link to="/blog" className="link-underline">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={`/blog?category=${article.category}`} className="link-underline">
                  {categoryName(article.category)}
                </Link>
              </li>
            </ol>
          </nav>
          <h1 id="article-title" className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:leading-[1.08]">
            {article.title}
          </h1>
          {article.excerpt && <p className="mt-5 text-xl leading-relaxed text-muted">{article.excerpt}</p>}
          <ArticleMeta article={article} className="mt-6" />
          {article.author.role && <p className="mt-1 text-sm text-muted">{article.author.role}</p>}
        </Container>
      </header>

      <Container className="max-w-5xl">
        <div className="aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] border border-grey">
          <ArticleCover article={article} priority />
        </div>
      </Container>

      <Container className="max-w-3xl py-14">
        <ArticleBody blocks={article.body} />
        <div className="mt-14 border-t border-grey pt-8">
          <ShareLinks title={article.title} url={url} />
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-grey-100 bg-white py-16 sm:py-20">
          <Container>
            <h2 id="related-title" className="mb-10 text-3xl font-bold tracking-tight">
              Related articles
            </h2>
            <BlogGrid articles={related} />
          </Container>
        </section>
      )}
    </article>
  )
}
