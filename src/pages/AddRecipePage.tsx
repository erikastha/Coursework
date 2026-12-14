import { useNavigate } from 'react-router-dom'
import RecipeForm from '../components/RecipeForm'
import { useRecipeStore } from '../store/recipeStore'
import type { RecipeInput } from '../types/recipe'

function AddRecipePage() {
  const navigate = useNavigate()
  const addRecipe = useRecipeStore((state) => state.addRecipe)

  async function handleSubmit(values: RecipeInput) {
    const created = await addRecipe(values)
    navigate(`/recipes/${created.id}`)
  }

  return (
    <section>
      <h1>Add a recipe</h1>
      <RecipeForm submitLabel="Add recipe" onSubmit={handleSubmit} />
    </section>
  )
}

export default AddRecipePage