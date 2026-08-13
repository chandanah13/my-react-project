import multer from 'multer'
import { ApiError } from '../utils/apiError.js'

export const uploadImages = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 10 },
  fileFilter: (_req, file, callback) => {
    if (!file.mimetype.startsWith('image/')) {
      callback(ApiError.badRequest('Only image files can be uploaded'))
      return
    }
    callback(null, true)
  },
}).array('images', 10)
