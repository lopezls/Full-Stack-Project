import { Link, useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Header } from '../components/Header.jsx'
import { Recipe } from '../components/Recipe.jsx'
import { getRecipeById } from '../api/recipes.js'

export function ViewRecipe() {
  const { recipeId } = useParams()
  const recipeQuery = useQuery({
    queryKey: ['recipe', recipeId],
    queryFn: () => getRecipeById(recipeId),
  })
  const recipe = recipeQuery.data

  return (
    <div style={{ padding: 8 }}>
      <Header />
      <br />
      <hr />
      <Link to='/recipes'>Back to recipes</Link>
      <br />
      <hr />
      {recipe && recipe._id ? (
        <Recipe {...recipe} fullRecipe />
      ) : (
        `Recipe with id ${recipeId} not found.`
      )}
    </div>
  )
}
