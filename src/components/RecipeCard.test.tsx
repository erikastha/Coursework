import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import RecipeCard from './RecipeCard'
import type { Recipe } from '../types/recipe'

const recipe: Recipe = {
  id: 1,
  title: 'Chicken Momo',
  category: 'Dinner',
  description: 'Juicy steamed dumplings.',
  prepTimeMinutes: 65,
  servings: 4,
  difficulty: 'Medium',
  ingredients: ['flour', 'chicken'],
  steps: ['mix', 'steam'],
}

function renderCard() {
  return render(
    <MemoryRouter>
      <RecipeCard recipe={recipe} />
    </MemoryRouter>,
  )
}

describe('RecipeCard', () => {
  it('shows the recipe title, category and details', () => {
    renderCard()

    expect(screen.getByRole('link', { name: 'Chicken Momo' })).toBeInTheDocument()
    expect(screen.getByText('Dinner')).toBeInTheDocument()
    expect(screen.getByText(/65 min, serves 4, Medium/)).toBeInTheDocument()
  })

  it('links to the detail page of the recipe', () => {
    renderCard()

    expect(screen.getByRole('link', { name: 'Chicken Momo' })).toHaveAttribute(
      'href',
      '/recipes/1',
    )
  })
})