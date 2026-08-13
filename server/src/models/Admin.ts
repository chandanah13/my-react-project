import bcrypt from 'bcryptjs'
import { Schema, model, type HydratedDocument, type Model } from 'mongoose'

export interface AdminAttrs {
  name: string
  email: string
  passwordHash: string
}

export interface AdminMethods {
  verifyPassword(password: string): Promise<boolean>
}

export type AdminDocument = HydratedDocument<AdminAttrs, AdminMethods>

const adminSchema = new Schema<AdminAttrs, Model<AdminAttrs, {}, AdminMethods>, AdminMethods>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
  },
  { timestamps: true },
)

adminSchema.methods.verifyPassword = function verifyPassword(password: string) {
  return bcrypt.compare(password, this.passwordHash)
}

export const hashPassword = (password: string) => bcrypt.hash(password, 12)

export const Admin = model<AdminAttrs, Model<AdminAttrs, {}, AdminMethods>>('Admin', adminSchema)
