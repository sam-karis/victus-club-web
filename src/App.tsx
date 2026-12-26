import { Link, Route, Routes } from 'react-router'
import { ClubPage } from './pages/ClubPage'
import { ClubsPage } from './pages/ClubsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<ClubsPage />} />
      <Route path="/clubs/:clubId" element={<ClubPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

function NotFoundPage() {
  return (
    <main>
      <Link to="/">All clubs</Link>
      <article>
        <h1>Page not found</h1>
      </article>
    </main>
  )
}

export default App
