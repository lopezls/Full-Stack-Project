import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { User } from './User.jsx'

export function Post({ _id, title, contents, author, fullPost }) {
  return (
    <article>
      <h3>{fullPost ? title : <Link to={`/posts/${_id}`}>{title}</Link>}</h3>
      <div>{contents}</div>
      {author && (
        <em>
          <br />
          Written by <User id={author} />
        </em>
      )}
    </article>
  )
}

Post.propTypes = {
  _id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  contents: PropTypes.string,
  author: PropTypes.string,
  fullPost: PropTypes.bool,
}
