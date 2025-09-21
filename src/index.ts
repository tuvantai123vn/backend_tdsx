import http from 'http'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import { Server } from 'socket.io'
import productionRoutes from './features/production.routes.js'
import reportsRoutes from './features/reports.routes.js'
import materialsRoutes from './features/materials.routes.js'
import usersRoutes from './features/users.routes.js'

import { env } from './config/env.js'
import { registerChat } from './chat/chat.gateway.js'

const app = express()
app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }))
app.use(helmet())
app.use(morgan('dev'))
app.use(express.json({ limit: '2mb' }))

app.use('/api/production', productionRoutes)
app.use('/api/reports', reportsRoutes)
app.use('/api/materials', materialsRoutes)
app.use('/api/users', usersRoutes)

const server = http.createServer(app)
const io = new Server(server, { cors: { origin: env.CLIENT_ORIGIN } })
registerChat(io)

server.listen(env.PORT, () => console.log('Server listening on', env.PORT))
