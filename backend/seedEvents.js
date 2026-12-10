import dotenv from 'dotenv'
dotenv.config()
import mongoose from 'mongoose'
import { initDatabase } from './src/db/init.js'
import { Post } from './src/db/models/post.js'
import { trackEvent } from './src/services/events.js'

async function seed() {
  await initDatabase()
  const posts = await Post.find({})
  if (posts.length === 0) {
    console.log('No posts found. Create a post on the blog first.')
  }
  let total = 0
  for (const post of posts) {
    for (let d = 1; d <= 14; d++) {
      const views = 1 + Math.floor(Math.random() * 9)
      for (let i = 0; i < views; i++) {
        const start = new Date(
          Date.now() - d * 24 * 3600 * 1000 - Math.random() * 12 * 3600 * 1000,
        )
        const end = new Date(
          start.getTime() + (30 + Math.floor(Math.random() * 270)) * 1000,
        )
        const event = await trackEvent({
          postId: post._id,
          action: 'startView',
          date: start,
        })
        await trackEvent({
          postId: post._id,
          session: event.session,
          action: 'endView',
          date: end,
        })
        total++
      }
    }
  }
  console.log(`created ${total} fake views across ${posts.length} posts`)
  await mongoose.disconnect()
}

seed()
