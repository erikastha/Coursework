import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard'
import StatusMessage from '../components/StatusMessage'
import { useAuthStore } from '../store/authStore'
import { useRecipeStore } from '../store/recipeStore'

function RecipesPage() {
  const { recipes, loading, error, loadRecipes } = useRecipeStore()
  const token = useAuthStore((state) => state.token)

  useEffect(() => {
    loadRecipes()
  }, [loadRecipes])

  return (
    <section>
      <h1>Recipes</h1>

      <p className="notice">
        Demo note: there is no real server, so changes are kept in memory only and
        are lost when you refresh the page.
      </p>

      {token ? (
        <Link className="button-link" to="/recipes/new">Add recipe</Link>
      ) : (
        <p>
          <Link to="/login">Log in</Link> to add, edit or delete recipes.
        </p>
      )}

      {loading && <StatusMessage type="loading" message="Loading recipes..." />}

      {error && (
        <StatusMessage
          type="error"
          message={`Something went wrong: ${error} Please refresh the page and try again.`}
        />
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