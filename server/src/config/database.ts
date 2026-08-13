import mongoose from 'mongoose'
import { env } from './env.js'

export const connectDatabase = async (): Promise<void> => {
  mongoose.set('strictQuery', true)
  await mongoose.connect(env.mongodbUri)
  console.log(`MongoDB connected: ${mongoose.connection.name}`)
}

export const disconnectDatabase = async (): Promise<void> => {
  await mongoose.disconnect()
}
