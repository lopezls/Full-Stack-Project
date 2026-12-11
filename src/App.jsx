import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Chat } from './pages/Chat.jsx'
import { Blog } from './pages/Blog.jsx'
import { Recipes } from './pages/Recipes.jsx'
import { ViewRecipe } from './pages/ViewRecipe.jsx'
import { ViewPost } from './pages/ViewPost.jsx'
import { Signup } from './pages/Signup.jsx'
import { Login } from './pages/Login.jsx'
import { AuthContextProvider } from './contexts/AuthContext.jsx'
import { SocketIOContextProvider } from './contexts/SocketIOContext.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const queryClient = new QueryClient()

const router = createBrowserRouter([
  {
    path: '/',
    element: <Chat />,
  },
  {
    path: '/blog',
    element: <Blog />,
  },
  {
    path: '/recipes',
    element: <Recipes />,
  },
  {
    path: '/recipes/:recipeId',
    element: <ViewRecipe />,
  },
  {
    path: '/posts/:postId',
    element: <ViewPost />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/login',
    element: <Login />,
  },
])

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
        <SocketIOContextProvider>
          <RouterProvider router={router} />
        </SocketIOContextProvider>
      </AuthContextProvider>
    </QueryClientProvider>
  )
}
