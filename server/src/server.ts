import { createApp } from './app.js'
import { connectDatabase } from './config/database.js'
import { env } from './config/env.js'

const start = async () => {
  await connectDatabase()
  createApp().listen(env.port, () => {
    console.log(`API listening on http://localhost:${env.port}`)
  })
}

start().catch((error) => {
  console.error('Failed to start server', error)
  process.exit(1)
})
