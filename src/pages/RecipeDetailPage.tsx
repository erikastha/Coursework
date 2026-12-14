import { useParams } from 'react-router-dom'

function RecipeDetailPage() {
  const { id } = useParams()

  return (
    <section>
      <h1>Recipe details</h1>
      <p>Showing recipe number {id}.</p>
    </section>
  )
}

export default RecipeDetailPage