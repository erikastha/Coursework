import type { Recipe } from '../types/recipe'

export async function fetchRecipes(): Promise<Recipe[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/recipes.json`)

  if (!response.ok) {
    throw new Error(`Could not load recipes (status ${response.status}).`)
  }

  return response.json()
}