import type { Recipe } from '../types/recipe'

export async function fetchRecipes(): Promise<Recipe[]> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/recipes.json`)

  if (!response.ok) {
    throw new Error(`Could not load recipes (status ${response.status}).`)
  }

  return response.json()
}

export async function fetchRecipeById(id: number): Promise<Recipe | undefined> {
  const recipes = await fetchRecipes()
  return recipes.find((recipe) => recipe.id === id)
}