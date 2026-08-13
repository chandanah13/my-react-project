import { v2 as cloudinary } from 'cloudinary'
import { env, isCloudinaryConfigured } from '../config/env.js'
import { ApiError } from '../utils/apiError.js'
import type { PropertyImage } from '../models/Property.js'

if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  })
}

const uploadBuffer = (buffer: Buffer, filename: string): Promise<PropertyImage> =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: env.cloudinary.folder, resource_type: 'image' },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error('Cloudinary upload failed'))
          return
        }
        resolve({ url: result.secure_url, alt: filename, publicId: result.public_id })
      },
    )
    stream.end(buffer)
  })

export const uploadPropertyImages = async (
  files: Express.Multer.File[],
): Promise<PropertyImage[]> => {
  if (!isCloudinaryConfigured()) {
    throw new ApiError(
      503,
      'Image uploads are unavailable: set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.',
    )
  }

  return Promise.all(
    files.map((file) => uploadBuffer(file.buffer, file.originalname.replace(/\.[^.]+$/, ''))),
  )
}

export const deletePropertyImage = async (publicId: string): Promise<void> => {
  if (!isCloudinaryConfigured()) {
    return
  }
  await cloudinary.uploader.destroy(publicId)
}
