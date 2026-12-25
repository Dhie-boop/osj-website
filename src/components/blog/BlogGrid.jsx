import BlogCard from './BlogCard'

export default function BlogGrid({ articles, headingLevel }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <li key={article.slug}>
          <BlogCard article={article} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  )
}
