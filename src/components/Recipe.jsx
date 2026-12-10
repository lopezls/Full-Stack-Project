import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { User } from './User.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'
import { likeRecipe } from '../api/recipes.js'

export function Recipe({
  _id,
  title,
  ingredients = [],
  imageUrl,
  author,
  likeCount = 0,
  fullRecipe,
}) {
  const [token] = useAuth()
  const queryClient = useQueryClient()
  const likeMutation = useMutation({
    mutationFn: () => likeRecipe(token, _id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recipes'] })
      queryClient.invalidateQueries({ queryKey: ['recipe', _id] })
    },
  })

  return (
    <article style={{ marginBottom: 24 }}>
      <h3>{fullRecipe ? title : <Link to={`/recipes/${_id}`}>{title}</Link>}</h3>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          style={{ maxWidth: 300, display: 'block', marginBottom: 8 }}
        />
      )}
      <strong>Ingredients:</strong>
      <ul>
        {ingredients.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
      <div>
        <b>
          {likeCount} {likeCount === 1 ? 'like' : 'likes'}
        </b>{' '}
        {token && (
          <button
            onClick={() => likeMutation.mutate()}
            disabled={likeMutation.isPending}
          >
            Like
          </button>
        )}
      </div>
      <em>
        Posted by <User id={author} />
      </em>
    </article>
  )
}

Recipe.propTypes = {
  _id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  ingredients: PropTypes.arrayOf(PropTypes.string),
  imageUrl: PropTypes.string,
  author: PropTypes.string.isRequired,
  likeCount: PropTypes.number,
  fullRecipe: PropTypes.bool,
}
