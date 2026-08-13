import type { NextFunction, Request, Response } from 'express'
import { MongoServerError } from 'mongodb'
import mongoose from 'mongoose'
import { ApiError } from '../utils/apiError.js'
import { sendError } from '../utils/apiResponse.js'

export const notFoundHandler = (req: Request, res: Response) =>
  sendError(res, 404, `Route not found: ${req.method} ${req.originalUrl}`)

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof ApiError) {
    sendError(res, error.statusCode, error.message, error.details)
    return
  }

  if (error instanceof mongoose.Error.ValidationError) {
    sendError(
      res,
      400,
      'Validation failed',
      Object.values(error.errors).map((issue) => ({
        path: issue.path,
        message: issue.message,
      })),
    )
    return
  }

  if (error instanceof mongoose.Error.CastError) {
    sendError(res, 400, `Invalid value for ${error.path}`)
    return
  }

  if (error instanceof MongoServerError && error.code === 11000) {
    sendError(res, 409, 'A record with these details already exists', error.keyValue)
    return
  }

  console.error(error)
  sendError(res, 500, 'Something went wrong')
}
