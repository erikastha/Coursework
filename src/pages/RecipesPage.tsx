import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import RecipeCard from '../components/RecipeCard'
import { useRecipeStore } from '../store/recipeStore'

function RecipesPage() {
  const { recipes, loading, error, loadRecipes } = useRecipeStore()

  useEffect(() => {
    loadRecipes()
  }, [loadRecipes])

  return (
    <section>
      <h1>Recipes</h1>
            <Link className="button-link" to="/recipes/new">Add recipe</Link>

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