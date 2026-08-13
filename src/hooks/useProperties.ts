import { useEffect, useState } from 'react'
import { fetchPublishedProperties, type PropertyQueryParams } from '../api/properties'
import type { Property } from '../types'

interface PropertiesState {
  properties: Property[]
  loading: boolean
  error: string | null
}

export const useProperties = (params: PropertyQueryParams = {}): PropertiesState => {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const key = JSON.stringify(params)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    fetchPublishedProperties(JSON.parse(key) as PropertyQueryParams, controller.signal)
      .then((items) => {
        setProperties(items)
        setLoading(false)
      })
      .catch((cause: unknown) => {
        if (controller.signal.aborted) {
          return
        }
        setError(cause instanceof Error ? cause.message : 'Unable to load properties')
        setLoading(false)
      })

    return () => controller.abort()
  }, [key])

  return { properties, loading, error }
}
