import PropTypes from 'prop-types'
import { User } from './User.jsx'

export function Recipe({ title, ingredients = [], imageUrl, author }) {
  return (
    <article style={{ marginBottom: 24 }}>
      <h3>{title}</h3>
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
      <em>
        Posted by <User id={author} />
      </em>
    </article>
  )
}

Recipe.propTypes = {
  title: PropTypes.string.isRequired,
  ingredients: PropTypes.arrayOf(PropTypes.string),
  imageUrl: PropTypes.string,
  author: PropTypes.string.isRequired,
}
