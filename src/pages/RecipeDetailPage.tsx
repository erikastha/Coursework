import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchRecipeById } from '../services/recipeService'
import type { Recipe } from '../types/recipe'

function RecipeDetailPage() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState<Recipe | undefined>(undefined)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchRecipeById(Number(id))
      .then(setRecipe)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p role="status">Loading recipe...</p>

  if (error) {
    return (
      <p role="alert" className="message-error">
        Something went wrong: {error} Please refresh the page and try again.
      </p>
    )
  }

  if (!recipe) {
    return (
      <section>
        <h1>Recipe not found</h1>
        <p>We couldn't find a recipe with that number.</p>
        <Link to="/recipes">Back to recipes</Link>
      </section>
    )
  }

  return (
    <article className="recipe-detail">
      <Link to="/recipes">&larr; Back to recipes</Link>
      <p className="recipe-category">{recipe.category}</p>
      <h1>{recipe.title}</h1>
      <p>{recipe.description}</p>
      <p className="recipe-meta">
        {recipe.prepTimeMinutes} min, serves {recipe.servings}, {recipe.difficulty}
      </p>

      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2>Steps</h2>
      <ol>
        {recipe.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </article>
  )
}

export default RecipeDetailPage