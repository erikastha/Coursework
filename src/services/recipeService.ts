import type { Recipe } from '../types/recipe'

// There is no real server, so create, update and delete are simulated.
// The small delay imitates a network request.
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms))

export async function fetchRecipes(): Promise<Recipe[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/recipes.json`)

  if (!response.ok) {
    throw new Error(`Could not load recipes (status ${response.status}).`)
  }

  return response.json()
}

export async function createRecipe(recipe: Recipe): Promise<Recipe> {
  await delay()
  return recipe
}

export async function updateRecipe(recipe: Recipe): Promise<Recipe> {
  await delay()
  return recipe
}

export async function deleteRecipe(id: number): Promise<number> {
  await delay()
  return id
}