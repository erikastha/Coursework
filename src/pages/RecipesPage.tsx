import { useEffect, useState } from 'react'
import RecipeCard from '../components/RecipeCard'
import { fetchRecipes } from '../services/recipeService'
import type { Recipe } from '../types/recipe'

function RecipesPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchRecipes()
      .then(setRecipes)
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section>
      <h1>Recipes</h1>

      {loading && <p role="status">Loading recipes...</p>}

      {error && (
        <p role="alert" className="message-error">
          Something went wrong: {error} Please refresh the page and try again.
        </p>
      )}

      {!loading && !error && recipes.length === 0 && (
        <p>No recipes yet. Add your first recipe to get started.</p>
      )}

      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </section>
  )
}

export default RecipesPage