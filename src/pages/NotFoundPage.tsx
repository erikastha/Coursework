import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>That page doesn't exist.</p>
      <Link to="/">Go back home</Link>
    </section>
  )
}

export default NotFoundPage