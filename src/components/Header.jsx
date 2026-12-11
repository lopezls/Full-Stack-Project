import { Link } from 'react-router-dom'
import { User } from './User.jsx'
import { jwtDecode } from 'jwt-decode'
import { useAuth } from '../contexts/AuthContext.jsx'

export function Header() {
  const [token, setToken] = useAuth()

  const nav = (
    <div>
      <Link to='/'>Chat</Link> | <Link to='/blog'>Blog</Link> |{' '}
      <Link to='/recipes'>Recipes</Link>
    </div>
  )

  if (token) {
    const { sub } = jwtDecode(token)
    return (
      <div>
        {nav}
        <br />
        Logged in as <User id={sub} />
        <br />
        <button onClick={() => setToken(null)}>Logout</button>
      </div>
    )
  }

  return (
    <div>
      {nav}
      <br />
      <Link to='/login'>Log In</Link> | <Link to='/signup'>Sign Up</Link>
    </div>
  )
}
