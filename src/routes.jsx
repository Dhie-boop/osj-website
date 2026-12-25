import PageLayout from './components/layout/PageLayout'
import AboutPage from './pages/AboutPage'
import ArticlePage from './pages/ArticlePage'
import BlogPage from './pages/BlogPage'
import CommunityPage from './pages/CommunityPage'
import LandingPage from './pages/LandingPage'
import NotFoundPage from './pages/NotFoundPage'
import TeamPage from './pages/TeamPage'

/** Route table shared by the browser app and the tests. */
export const routes = [
  {
    element: <PageLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'team', element: <TeamPage /> },
      { path: 'community', element: <CommunityPage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'blog/:slug', element: <ArticlePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
