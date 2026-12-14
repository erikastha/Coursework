import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import RecipeForm from '../components/RecipeForm'
import { useRecipeStore } from '../store/recipeStore'
import type { RecipeInput } from '../types/recipe'

function EditRecipePage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { recipes, loading, error, loadRecipes, editRecipe } = useRecipeStore()

  useEffect(() => {
    loadRecipes()
  }, [loadRecipes])

  const recipe = recipes.find((r) => r.id === Number(id))

  async function handleSubmit(values: RecipeInput) {
    if (!recipe) return
    await editRecipe({ ...values, id: recipe.id })
    navigate(`/recipes/${recipe.id}`)
  }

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
    <section>
      <h1>Edit recipe</h1>
      <RecipeForm initialValues={recipe} submitLabel="Save changes" onSubmit={handleSubmit} />
    </section>
  )
}

export default EditRecipePage