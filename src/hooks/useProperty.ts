import { useEffect, useState } from 'react'
import { fetchPublishedProperty } from '../api/properties'
import { ApiRequestError } from '../api/client'
import type { Property } from '../types'

interface PropertyState {
  property: Property | null
  loading: boolean
  notFound: boolean
  error: string | null
}

export const useProperty = (slug: string | undefined): PropertyState => {
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) {
      setNotFound(true)
      setLoading(false)
      return
    }

    const controller = new AbortController()
    setLoading(true)
    setNotFound(false)
    setError(null)

    fetchPublishedProperty(slug, controller.signal)
      .then((item) => {
        setProperty(item)
        setLoading(false)
      })
      .catch((cause: unknown) => {
        if (controller.signal.aborted) {
          return
        }
        if (cause instanceof ApiRequestError && cause.status === 404) {
          setNotFound(true)
        } else {
          setError(cause instanceof Error ? cause.message : 'Unable to load this property')
        }
        setLoading(false)
      })

    return () => controller.abort()
  }, [slug])

  return { property, loading, notFound, error }
}
