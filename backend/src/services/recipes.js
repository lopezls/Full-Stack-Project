import { Recipe } from '../db/models/recipe.js'

const withLikeCount = (recipe) =>
  recipe && { ...recipe, likeCount: (recipe.likes ?? []).length }

export async function createRecipe(userId, { title, ingredients, imageUrl }) {
  const recipe = new Recipe({ title, ingredients, imageUrl, author: userId })
  return await recipe.save()
}

export async function listAllRecipes({
  sortBy = 'createdAt',
  sortOrder = 'descending',
} = {}) {
  const dir = sortOrder === 'ascending' ? 1 : -1
  const sort =
    sortBy === 'likes'
      ? { likeCount: dir, createdAt: -1 }
      : { createdAt: dir }
  return await Recipe.aggregate([
    { $addFields: { likeCount: { $size: { $ifNull: ['$likes', []] } } } },
    { $sort: sort },
  ])
}

export async function listRecipesByAuthor(userId) {
  const recipes = await Recipe.find({ author: userId })
    .sort({ createdAt: -1 })
    .lean()
  return recipes.map(withLikeCount)
}

export async function getRecipeById(recipeId) {
  return withLikeCount(await Recipe.findById(recipeId).lean())
}

export async function likeRecipe(userId, recipeId) {
  const recipe = await Recipe.findByIdAndUpdate(
    recipeId,
    { $addToSet: { likes: userId } },
    { new: true },
  ).lean()
  return withLikeCount(recipe)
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
