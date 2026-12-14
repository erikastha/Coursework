export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export interface Recipe {
  id: number
  title: string
  category: string
  description: string
  prepTimeMinutes: number
  servings: number
  difficulty: Difficulty
  ingredients: string[]
  steps: string[]
}
export type RecipeInput = Omit<Recipe, 'id'>