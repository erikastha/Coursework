import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'

interface RecipeCardProps {
  recipe: Recipe
}

function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="recipe-card">
      <p className="recipe-category">{recipe.category}</p>
      <h2>
        <Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link>
      </h2>
      <p>{recipe.description}</p>
      <p className="recipe-meta">
        {recipe.prepTimeMinutes} min, serves {recipe.servings}, {recipe.difficulty}
      </p>
    </article>
  )
}

export default RecipeCard