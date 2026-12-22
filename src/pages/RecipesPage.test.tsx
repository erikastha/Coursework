import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import RecipesPage from './RecipesPage'
import { useRecipeStore } from '../store/recipeStore'
import type { Recipe } from '../types/recipe'

function makeRecipe(id: number, title: string, category: string): Recipe {
  return {
    id,
    title,
    category,
    description: `${title} description text`,
    prepTimeMinutes: 20,
    servings: 2,
    difficulty: 'Easy',
    ingredients: ['one', 'two'],
    steps: ['first', 'second'],
  }
}

const recipes = [
  makeRecipe(1, 'Chicken Momo', 'Dinner'),
  makeRecipe(2, 'Fluffy Pancakes', 'Breakfast'),
]

function renderPage() {
  return render(
    <MemoryRouter>
      <RecipesPage />
    </MemoryRouter>,
  )
}

describe('RecipesPage search and filter', () => {
  beforeEach(() => {
    useRecipeStore.setState({ recipes, loading: false, loaded: true, error: null })
  })

  it('filters recipes by search text', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByLabelText('Search recipes'), 'momo')

    expect(screen.getByText('Chicken Momo')).toBeInTheDocument()
    expect(screen.queryByText('Fluffy Pancakes')).not.toBeInTheDocument()
    expect(screen.getByText('Showing 1 of 2 recipes.')).toBeInTheDocument()
  })

  it('filters recipes by category', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.selectOptions(screen.getByLabelText('Category'), 'Breakfast')

    expect(screen.getByText('Fluffy Pancakes')).toBeInTheDocument()
    expect(screen.queryByText('Chicken Momo')).not.toBeInTheDocument()
  })

  it('shows a message when nothing matches', async () => {
    const user = userEvent.setup()
    renderPage()

    await user.type(screen.getByLabelText('Search recipes'), 'zzzz')

    expect(screen.getByText(/No recipes match your search/)).toBeInTheDocument()
  })
})