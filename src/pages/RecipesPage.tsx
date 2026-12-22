import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import FormField from '../components/FormField'
import RecipeCard from '../components/RecipeCard'
import StatusMessage from '../components/StatusMessage'
import { useAuthStore } from '../store/authStore'
import { useRecipeStore } from '../store/recipeStore'

const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert']

function RecipesPage() {
  const { recipes, loading, error, loadRecipes } = useRecipeStore()
  const token = useAuthStore((state) => state.token)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  useEffect(() => {
    loadRecipes()
  }, [loadRecipes])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return recipes.filter((recipe) => {
      const matchesCategory = category === 'All' || recipe.category === category
      const matchesSearch =
        term === '' ||
        recipe.title.toLowerCase().includes(term) ||
        recipe.ingredients.some((item) => item.toLowerCase().includes(term))
      return matchesCategory && matchesSearch
    })
  }, [recipes, search, category])

  function clearFilters() {
    setSearch('')
    setCategory('All')
  }

  const hasRecipes = !loading && !error && recipes.length > 0

  return (
    <section>
      <h1>Recipes</h1>

      <p className="notice">
        Demo note: there is no real server, so changes are kept in memory only and
        are lost when you refresh the page.
      </p>

      {token ? (
        <Link className="button-link" to="/recipes/new">Add recipe</Link>
      ) : (
        <p>
          <Link to="/login">Log in</Link> to add, edit or delete recipes.
        </p>
      )}

      {loading && <StatusMessage type="loading" message="Loading recipes..." />}

      {error && (
        <StatusMessage
          type="error"
          message={`Something went wrong: ${error} Please refresh the page and try again.`}
        />
      )}

      {!loading && !error && recipes.length === 0 && (
        <p>No recipes yet. Add your first recipe to get started.</p>
      )}

      {hasRecipes && (
        <>
          <div className="filters">
            <FormField id="search" label="Search recipes">
              <input
                id="search"
                type="search"
                placeholder="Title or ingredient"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </FormField>

            <FormField id="category-filter" label="Category">
              <select
                id="category-filter"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <p role="status">
            Showing {filtered.length} of {recipes.length} recipes.
          </p>

          {filtered.length === 0 && (
            <p>
              No recipes match your search.{' '}
              <button type="button" onClick={clearFilters}>
                Clear filters
              </button>
            </p>
          )}
        </>
      )}

      <div className="recipe-grid">
        {filtered.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </section>
  )
}

export default RecipesPage