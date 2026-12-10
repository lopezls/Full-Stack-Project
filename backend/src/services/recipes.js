import { Recipe } from '../db/models/recipe.js'

export async function createRecipe(userId, { title, ingredients, imageUrl }) {
  const recipe = new Recipe({ title, ingredients, imageUrl, author: userId })
  return await recipe.save()
}

export async function listAllRecipes() {
  return await Recipe.find({}).sort({ createdAt: -1 })
}

export async function listRecipesByAuthor(userId) {
  return await Recipe.find({ author: userId }).sort({ createdAt: -1 })
}

export async function getRecipeById(recipeId) {
  return await Recipe.findById(recipeId)
}

export async function updateRecipe(
  userId,
  recipeId,
  { title, ingredients, imageUrl },
) {
  return await Recipe.findOneAndUpdate(
    { _id: recipeId, author: userId },
    { $set: { title, ingredients, imageUrl } },
    { new: true },
  )
}

export async function deleteRecipe(userId, recipeId) {
  return await Recipe.deleteOne({ _id: recipeId, author: userId })
}
