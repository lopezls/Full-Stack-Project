import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Header } from '../components/Header.jsx'
import { CreateRecipe } from '../components/CreateRecipe.jsx'
import { Recipe } from '../components/Recipe.jsx'
import { getRecipes } from '../api/recipes.js'

const sortOptions = {
  newest: { sortBy: 'createdAt', sortOrder: 'descending' },
  mostLiked: { sortBy: 'likes', sortOrder: 'descending' },
  leastLiked: { sortBy: 'likes', sortOrder: 'ascending' },
}

export function Recipes() {
  const [sort, setSort] = useState('newest')
  const recipesQuery = useQuery({
    queryKey: ['recipes', sort],
    queryFn: () => getRecipes(sortOptions[sort]),
  })
  const recipes = Array.isArray(recipesQuery.data) ? recipesQuery.data : []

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
      <label htmlFor='recipe-sort'>Sort by: </label>
      <select
        id='recipe-sort'
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value='newest'>Newest</option>
        <option value='mostLiked'>Most liked</option>
        <option value='leastLiked'>Least liked</option>
      </select>
      <br />
      <br />
      {recipes.map((r) => (
        <Recipe key={r._id} {...r} />
      ))}
    </div>
  )
}
