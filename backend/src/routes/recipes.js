import {
  createRecipe,
  listAllRecipes,
  listRecipesByAuthor,
  getRecipeById,
  likeRecipe,
  updateRecipe,
  deleteRecipe,
} from '../services/recipes.js'
import { requireAuth } from '../middleware/jwt.js'

export function recipesRoutes(app) {
  app.get('/api/v1/recipes', async (req, res) => {
    try {
      const { sortBy, sortOrder } = req.query
      return res.json(await listAllRecipes({ sortBy, sortOrder }))
    } catch (err) {
      console.error('error listing recipes', err)
      return res.status(500).end()
    }
  })

  app.get('/api/v1/recipes/mine', requireAuth, async (req, res) => {
    try {
      return res.json(await listRecipesByAuthor(req.auth.sub))
    } catch (err) {
      return res.status(500).end()
    }
  })

  app.get('/api/v1/recipes/:id', async (req, res) => {
    try {
      const recipe = await getRecipeById(req.params.id)
      if (recipe === null) return res.status(404).end()
      return res.json(recipe)
    } catch (err) {
      return res.status(500).end()
    }
  })

  app.post('/api/v1/recipes', requireAuth, async (req, res) => {
    try {
      const recipe = await createRecipe(req.auth.sub, req.body)
      return res.json(recipe)
    } catch (err) {
      return res.status(400).end()
    }
  })

  app.post('/api/v1/recipes/:id/like', requireAuth, async (req, res) => {
    try {
      const recipe = await likeRecipe(req.auth.sub, req.params.id)
      if (recipe === null) return res.status(404).end()
      return res.json(recipe)
    } catch (err) {
      console.error('error liking recipe', err)
      return res.status(400).end()
    }
  })

  app.patch('/api/v1/recipes/:id', requireAuth, async (req, res) => {
    try {
      const recipe = await updateRecipe(req.auth.sub, req.params.id, req.body)
      if (recipe === null) return res.status(404).end()
      return res.json(recipe)
    } catch (err) {
      return res.status(400).end()
    }
  })

  app.delete('/api/v1/recipes/:id', requireAuth, async (req, res) => {
    try {
      const { deletedCount } = await deleteRecipe(req.auth.sub, req.params.id)
      if (deletedCount === 0) return res.status(404).end()
      return res.status(204).end()
    } catch (err) {
      return res.status(500).end()
    }
  })
}
