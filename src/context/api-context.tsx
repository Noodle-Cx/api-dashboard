import React, { createContext, useContext, useState, useEffect } from 'react'
import { ApiClient } from '../services/api'
import { ENVIRONMENTS, Environment } from '../types/api'

interface ApiContextType {
  apiClient: ApiClient | null
  currentEnvironment: Environment
  setEnvironment: (env: Environment) => void
  isLoading: boolean
}

const ApiContext = createContext<ApiContextType | undefined>(undefined)

export function ApiProvider({ children }: { children: React.ReactNode }) {
  const [apiClient, setApiClient] = useState<ApiClient | null>(null)
  const [currentEnvironment, setCurrentEnvironment] = useState<Environment>(ENVIRONMENTS[0])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initializeApi = () => {
      const userId = import.meta.env.VITE_USER_ID
      const apiKey = import.meta.env.VITE_API_KEY
      const privateKeyPem = import.meta.env.VITE_PRIVATE_KEY_PEM
      const baseUrl = import.meta.env.VITE_API_BASE_URL || currentEnvironment.baseUrl

      if (userId && apiKey && privateKeyPem) {
        const client = new ApiClient({
          baseUrl,
          userId,
          apiKey,
          privateKeyPem
        })
        setApiClient(client)
      }
      setIsLoading(false)
    }

    initializeApi()
  }, [currentEnvironment])

  const setEnvironment = (env: Environment) => {
    setCurrentEnvironment(env)
    if (apiClient) {
      apiClient.updateConfig({ baseUrl: env.baseUrl })
    }
  }

  return (
    <ApiContext.Provider value={{ apiClient, currentEnvironment, setEnvironment, isLoading }}>
      {children}
    </ApiContext.Provider>
  )
}

export function useApi() {
  const context = useContext(ApiContext)
  if (context === undefined) {
    throw new Error('useApi must be used within an ApiProvider')
  }
  return context
}
