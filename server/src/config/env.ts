import 'dotenv/config'

const required = (name: string, fallback?: string): string => {
  const value = process.env[name] ?? fallback
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

export const env = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  corsOrigins: (process.env.CORS_ORIGIN ?? 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
  mongodbUri: required('MONGODB_URI', 'mongodb://127.0.0.1:27017/sri-krishna-real-estate'),
  jwtSecret: required('JWT_SECRET', 'dev-only-insecure-secret'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  seedAdmin: {
    email: process.env.SEED_ADMIN_EMAIL ?? 'admin@srikrishnarealestate.in',
    password: process.env.SEED_ADMIN_PASSWORD ?? 'ChangeMe123!',
    name: process.env.SEED_ADMIN_NAME ?? 'Sri Krishna Admin',
  },
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME ?? '',
    apiKey: process.env.CLOUDINARY_API_KEY ?? '',
    apiSecret: process.env.CLOUDINARY_API_SECRET ?? '',
    folder: process.env.CLOUDINARY_FOLDER ?? 'sri-krishna-real-estate',
  },
}

export const isCloudinaryConfigured = () =>
  Boolean(env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret)
