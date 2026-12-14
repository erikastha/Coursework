import { create } from 'zustand'
import type { Recipe, RecipeInput } from '../types/recipe'
import {
  createRecipe,
  deleteRecipe,
  fetchRecipes,
  updateRecipe,
} from '../services/recipeService'

interface RecipeState {
  recipes: Recipe[]
  loading: boolean
  loaded: boolean
  error: string | null
  loadRecipes: () => Promise<void>
  addRecipe: (input: RecipeInput) => Promise<Recipe>
  editRecipe: (recipe: Recipe) => Promise<void>
  removeRecipe: (id: number) => Promise<void>
}

export const useRecipeStore = create<RecipeState>()((set, get) => ({
  recipes: [],
  loading: true,
  loaded: false,
  error: null,

  loadRecipes: async () => {
    if (get().loaded) return
    set({ loading: true, error: null })
    try {
      const recipes = await fetchRecipes()
      set({ recipes, loaded: true })
    } catch (err) {
      set({ error: err instanceof Error ? err.message : 'Unknown error' })
    } finally {
      set({ loading: false })
    }
  },

  addRecipe: async (input) => {
    await get().loadRecipes()
    const nextId = Math.max(0, ...get().recipes.map((r) => r.id)) + 1
    const created = await createRecipe({ ...input, id: nextId })
    set({ recipes: [...get().recipes, created] })
    return created
  },

  editRecipe: async (recipe) => {
    const updated = await updateRecipe(recipe)
    set({
      recipes: get().recipes.map((r) => (r.id === updated.id ? updated : r)),
    })
  },

  removeRecipe: async (id) => {
    await deleteRecipe(id)
    set({ recipes: get().recipes.filter((r) => r.id !== id) })
  },
}))