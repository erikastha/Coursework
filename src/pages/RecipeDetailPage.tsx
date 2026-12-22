import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { useRecipeStore } from '../store/recipeStore'
import StatusMessage from '../components/StatusMessage'

function RecipeDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { recipes, loading, error, loadRecipes, removeRecipe } = useRecipeStore()
  const token = useAuthStore((state) => state.token)
  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)

  useEffect(() => {
    loadRecipes()
  }, [loadRecipes])

  const recipe = recipes.find((r) => r.id === Number(id))

  async function handleDelete() {
    if (!recipe || !token) return
    setDeleting(true)
    setDeleteError(null)
    try {
      await removeRecipe(recipe.id)
      navigate('/recipes')
    } catch {
      setDeleteError('Could not delete this recipe. Please try again.')
      setDeleting(false)
    }
  }

  if (loading) return <p role="status">Loading recipe...</p>

  if (loading) return <StatusMessage type="loading" message="Loading recipe..." />

  if (error) {
    return (
      <StatusMessage
        type="error"
        message={`Something went wrong: ${error} Please refresh the page and try again.`}
      />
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

      {token ? (
        <div className="actions">
          <Link className="button-link" to={`/recipes/${recipe.id}/edit`}>Edit recipe</Link>

          {!confirming ? (
            <button type="button" className="button-danger" onClick={() => setConfirming(true)}>
              Delete recipe
            </button>
          ) : (
            <>
              <p>Delete this recipe? This can't be undone.</p>
              <button
                type="button"
                className="button-danger"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Yes, delete'}
              </button>
              <button type="button" onClick={() => setConfirming(false)} disabled={deleting}>
                Cancel
              </button>
            </>
          )}
        </div>
      ) : (
        <p className="notice">
          <Link to="/login">Log in</Link> to edit or delete this recipe.
        </p>
      )}

      {deleteError && (
        <p role="alert" className="message-error">
          {deleteError}
        </p>
      )}
    </article>
  )
}

export default RecipeDetailPage