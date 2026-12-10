import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../contexts/AuthContext.jsx'
import { createRecipe } from '../api/recipes.js'

export function CreateRecipe() {
  const [title, setTitle] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [token] = useAuth()

  const queryClient = useQueryClient()
  const createRecipeMutation = useMutation({
    mutationFn: () =>
      createRecipe(token, {
        title,
        ingredients: ingredients
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        imageUrl,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recipes'] })
      setTitle('')
      setIngredients('')
      setImageUrl('')
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    createRecipeMutation.mutate()
  }

  if (!token) return <div>Please log in to add a recipe.</div>

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor='recipe-title'>Title: </label>
        <input
          type='text'
          id='recipe-title'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <br />
      <div>
        <label htmlFor='recipe-image'>Image URL: </label>
        <input
          type='text'
          id='recipe-image'
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
      </div>
      <br />
      <label htmlFor='recipe-ingredients'>Ingredients (one per line):</label>
      <br />
      <textarea
        id='recipe-ingredients'
        rows={5}
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
      />
      <br />
      <input
        type='submit'
        value={createRecipeMutation.isPending ? 'Adding...' : 'Add Recipe'}
        disabled={!title || createRecipeMutation.isPending}
      />
      {createRecipeMutation.isSuccess ? <div>Recipe added!</div> : null}
    </form>
  )
}
