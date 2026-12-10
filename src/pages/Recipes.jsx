import { useQuery } from '@tanstack/react-query'
import { Header } from '../components/Header.jsx'
import { CreateRecipe } from '../components/CreateRecipe.jsx'
import { Recipe } from '../components/Recipe.jsx'
import { getRecipes } from '../api/recipes.js'

export function Recipes() {
  const recipesQuery = useQuery({
    queryKey: ['recipes'],
    queryFn: getRecipes,
  })
  const recipes = recipesQuery.data ?? []

  return (
    <div style={{ padding: 8 }}>
      <Header />
      <br />
      <hr />
      <h1>Recipe Sharing</h1>
      <CreateRecipe />
      <br />
      <hr />
      <h2>All Recipes</h2>
      {recipes.map((r) => (
        <Recipe
          key={r._id}
          title={r.title}
          ingredients={r.ingredients}
          imageUrl={r.imageUrl}
          author={r.author}
        />
      ))}
    </div>
  )
}
