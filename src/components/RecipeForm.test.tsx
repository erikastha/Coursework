import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import RecipeForm from './RecipeForm'

describe('RecipeForm', () => {
  it('shows validation errors and does not submit when the form is empty', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()
    render(<RecipeForm submitLabel="Add recipe" onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: 'Add recipe' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Please fix 6 problems below.')
    expect(screen.getByText('Title is required.')).toBeInTheDocument()
    expect(screen.getByText('Description is required.')).toBeInTheDocument()
    expect(screen.getByText('Prep time is required.')).toBeInTheDocument()
    expect(screen.getByText('Add at least 2 ingredients, one per line.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits cleaned values when the form is valid', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    const user = userEvent.setup()
    render(<RecipeForm submitLabel="Add recipe" onSubmit={onSubmit} />)

    await user.type(screen.getByLabelText('Title'), 'Test Pasta')
    await user.type(screen.getByLabelText('Description'), 'A simple test recipe.')
    await user.type(screen.getByLabelText('Prep time (minutes)'), '20')
    await user.type(screen.getByLabelText('Servings'), '2')
    await user.type(screen.getByLabelText(/Ingredients/), 'pasta{Enter}sauce')
    await user.type(screen.getByLabelText(/Steps/), 'boil{Enter}serve')
    await user.click(screen.getByRole('button', { name: 'Add recipe' }))

    expect(onSubmit).toHaveBeenCalledWith({
      title: 'Test Pasta',
      category: 'Dinner',
      description: 'A simple test recipe.',
      prepTimeMinutes: 20,
      servings: 2,
      difficulty: 'Easy',
      ingredients: ['pasta', 'sauce'],
      steps: ['boil', 'serve'],
    })
  })
})