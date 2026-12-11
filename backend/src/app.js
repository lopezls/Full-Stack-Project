import express from 'express'
import { createServer } from 'node:http'
import { Server } from 'socket.io'
import { postsRoutes } from './routes/posts.js'
import { userRoutes } from './routes/users.js'
import { recipesRoutes } from './routes/recipes.js'
import { eventRoutes } from './routes/events.js'
import { handleSocket } from './socket.js'
import bodyParser from 'body-parser'
import cors from 'cors'

const app = express()

app.use(bodyParser.json())
app.use(cors())

postsRoutes(app)
userRoutes(app)
recipesRoutes(app)
eventRoutes(app)

app.get('/', (req, res) => {
  res.send('Hello from Express Nodemon!')
})

const server = createServer(app)
const io = new Server(server, {
  cors: {
    origin: '*',
  },
})
handleSocket(io)

export { server as app }
