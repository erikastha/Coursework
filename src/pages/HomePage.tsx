import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import RecipeCard from '../components/RecipeCard'
import StatusMessage from '../components/StatusMessage'
import { useRecipeStore } from '../store/recipeStore'

function HomePage() {
  const { recipes, loading, error, loadRecipes } = useRecipeStore()

  useEffect(() => {
    loadRecipes()
  }, [loadRecipes])

  const featured = recipes.slice(0, 3)

  return (
    <section>
      <h1>Welcome to your Recipe Collection</h1>
      <p>Browse, add and manage your favourite recipes.</p>

      <h2>Featured recipes</h2>

      {loading && <StatusMessage type="loading" message="Loading recipes..." />}

      {error && (
        <StatusMessage
          type="error"
          message={`Something went wrong: ${error} Please refresh the page and try again.`}
        />
      )}

      <div className="recipe-grid">
        {featured.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      <p>
        <Link to="/recipes">See all recipes</Link>
      </p>
    </section>
  )
}

export default HomePage