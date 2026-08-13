import { connectDatabase, disconnectDatabase } from '../config/database.js'
import { env } from '../config/env.js'
import { Admin, hashPassword } from '../models/Admin.js'
import { Property } from '../models/Property.js'
import { sampleProperties } from './sampleProperties.js'

const seed = async () => {
  await connectDatabase()

  const existingAdmin = await Admin.findOne({ email: env.seedAdmin.email.toLowerCase() })
  if (existingAdmin) {
    console.log(`Admin already present: ${existingAdmin.email}`)
  } else {
    await Admin.create({
      name: env.seedAdmin.name,
      email: env.seedAdmin.email.toLowerCase(),
      passwordHash: await hashPassword(env.seedAdmin.password),
    })
    console.log(`Created admin: ${env.seedAdmin.email}`)
  }

  await Property.deleteMany({})
  const inserted = await Property.insertMany(sampleProperties)
  console.log(`Inserted ${inserted.length} properties`)

  await disconnectDatabase()
}

seed().catch(async (error) => {
  console.error('Seed failed', error)
  await disconnectDatabase()
  process.exit(1)
})
