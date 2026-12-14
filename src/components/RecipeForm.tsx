import { useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'
import type { Difficulty, RecipeInput } from '../types/recipe'

interface RecipeFormProps {
  initialValues?: RecipeInput
  submitLabel: string
  onSubmit: (values: RecipeInput) => Promise<void>
}

interface FormValues {
  title: string
  category: string
  description: string
  prepTimeMinutes: string
  servings: string
  difficulty: Difficulty
  ingredients: string
  steps: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const categories = ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert']
const difficulties: Difficulty[] = ['Easy', 'Medium', 'Hard']

function toFormValues(recipe?: RecipeInput): FormValues {
  return {
    title: recipe?.title ?? '',
    category: recipe?.category ?? 'Dinner',
    description: recipe?.description ?? '',
    prepTimeMinutes: recipe ? String(recipe.prepTimeMinutes) : '',
    servings: recipe ? String(recipe.servings) : '',
    difficulty: recipe?.difficulty ?? 'Easy',
    ingredients: recipe ? recipe.ingredients.join('\n') : '',
    steps: recipe ? recipe.steps.join('\n') : '',
  }
}

function splitLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  const title = values.title.trim()
  if (!title) errors.title = 'Title is required.'
  else if (title.length < 3) errors.title = 'Title must be at least 3 characters.'
  else if (title.length > 60) errors.title = 'Title must be 60 characters or fewer.'

  const description = values.description.trim()
  if (!description) errors.description = 'Description is required.'
  else if (description.length < 10)
    errors.description = 'Description must be at least 10 characters.'

  const prep = Number(values.prepTimeMinutes)
  if (values.prepTimeMinutes.trim() === '') errors.prepTimeMinutes = 'Prep time is required.'
  else if (!Number.isInteger(prep) || prep < 1 || prep > 600)
    errors.prepTimeMinutes = 'Prep time must be a whole number from 1 to 600.'

  const servings = Number(values.servings)
  if (values.servings.trim() === '') errors.servings = 'Servings is required.'
  else if (!Number.isInteger(servings) || servings < 1 || servings > 50)
    errors.servings = 'Servings must be a whole number from 1 to 50.'

  if (splitLines(values.ingredients).length < 2)
    errors.ingredients = 'Add at least 2 ingredients, one per line.'

  if (splitLines(values.steps).length < 2)
    errors.steps = 'Add at least 2 steps, one per line.'

  return errors
}

interface FieldProps {
  id: string
  label: string
  error?: string
  children: ReactNode
}

function Field({ id, label, error, children }: FieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

function RecipeForm({ initialValues, submitLabel, onSubmit }: RecipeFormProps) {
  const [values, setValues] = useState<FormValues>(toFormValues(initialValues))
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  function fieldProps(name: keyof FormValues) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    setSubmitting(true)
    setSubmitError(null)
    try {
      await onSubmit({
        title: values.title.trim(),
        category: values.category,
        description: values.description.trim(),
        prepTimeMinutes: Number(values.prepTimeMinutes),
        servings: Number(values.servings),
        difficulty: values.difficulty,
        ingredients: splitLines(values.ingredients),
        steps: splitLines(values.steps),
      })
    } catch {
      setSubmitError('Could not save the recipe. Please try again.')
      setSubmitting(false)
    }
  }

  const errorCount = Object.keys(errors).length

  return (
    <form className="recipe-form" onSubmit={handleSubmit} noValidate>
      {errorCount > 0 && (
        <p role="alert" className="message-error">
          Please fix {errorCount} {errorCount === 1 ? 'problem' : 'problems'} below.
        </p>
      )}

      <Field id="title" label="Title" error={errors.title}>
        <input type="text" {...fieldProps('title')} />
      </Field>

      <div className="form-row">
        <Field id="category" label="Category">
          <select {...fieldProps('category')}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </Field>

        <Field id="difficulty" label="Difficulty">
          <select {...fieldProps('difficulty')}>
            {difficulties.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="description" label="Description" error={errors.description}>
        <textarea rows={3} {...fieldProps('description')} />
      </Field>

      <div className="form-row">
        <Field id="prepTimeMinutes" label="Prep time (minutes)" error={errors.prepTimeMinutes}>
          <input type="number" {...fieldProps('prepTimeMinutes')} />
        </Field>

        <Field id="servings" label="Servings" error={errors.servings}>
          <input type="number" {...fieldProps('servings')} />
        </Field>
      </div>

      <Field id="ingredients" label="Ingredients (one per line)" error={errors.ingredients}>
        <textarea rows={6} {...fieldProps('ingredients')} />
      </Field>

      <Field id="steps" label="Steps (one per line)" error={errors.steps}>
        <textarea rows={6} {...fieldProps('steps')} />
      </Field>

      {submitError && (
        <p role="alert" className="message-error">
          {submitError}
        </p>
      )}

      <button type="submit" className="button-primary" disabled={submitting}>
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}

export default RecipeForm