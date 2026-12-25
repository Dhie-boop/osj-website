import Button from '../components/common/Button'
import Container from '../components/common/Container'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFoundPage({
  title = 'Page not found',
  description = 'The page you are looking for does not exist or has moved.',
  action = { to: '/', label: 'Go to the home page' },
}) {
  useDocumentTitle(title)
  return (
    <section aria-labelledby="page-title" className="py-24 sm:py-32">
      <Container className="max-w-3xl">
        <p className="font-mono text-sm text-muted">
          <span className="text-navy-300">$</span> git checkout {typeof window !== 'undefined' ? window.location.pathname : ''}
        </p>
        <p className="mt-1 font-mono text-sm text-danger">error: pathspec did not match any file known to git</p>
        <h1 id="page-title" className="mt-8 text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-lg text-muted">{description}</p>
        <Button to={action.to} className="mt-8">
          {action.label}
        </Button>
      </Container>
    </section>
  )
}
