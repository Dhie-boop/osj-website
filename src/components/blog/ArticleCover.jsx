import { categoryName } from '../../lib/blog'
import { cx } from '../../lib/format'

/**
 * The article's cover image. Without one, it shows a typographic cover in
 * brand colours, so no stock imagery is needed.
 */
export default function ArticleCover({ article, priority = false, className }) {
  if (article.cover?.src) {
    return (
      <img
        src={article.cover.src}
        alt={article.cover.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        width="1200"
        height="675"
        className={cx('size-full object-cover', className)}
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      className={cx(
        'surface-dark relative flex size-full flex-col justify-between overflow-hidden bg-navy p-6 [background-image:linear-gradient(rgb(248_249_250/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(248_249_250/0.06)_1px,transparent_1px)] [background-size:32px_32px]',
        className,
      )}
    >
      <span className="text-xs font-semibold tracking-[0.16em] text-navy-300 uppercase">
        {categoryName(article.category)}
      </span>
      <span className="line-clamp-3 font-mono text-sm text-navy-100/80">
        <span className="text-navy-300">$</span> cat {article.slug}.md
      </span>
    </div>
  )
}
