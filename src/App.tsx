import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, useEffect } from 'react'
import { Sidebar } from './components/layout/sidebar'
import { Header } from './components/layout/header'
import { Toaster } from './components/ui/toaster'
import { ApiProvider } from './context/api-context'
import { Dashboard } from './pages/dashboard'
import { Splits } from './pages/splits'
import { Contacts } from './pages/contacts'
import ContactDetails from './pages/contact-details'
import { Receipts } from './pages/receipts'
import { Settings } from './pages/settings'
import { NFValidation } from './pages/nf-validation'
import { AccountValidation } from './pages/account-validation'
import { QRCodes } from './pages/qr-codes'
import { FinancialInstitutions } from './pages/financial-institutions'
import { Webhooks } from './pages/webhooks'
import { PixTestKeys } from './pages/pix-test-keys'
import './App.css'

const queryClient = new QueryClient()

function App() {
  const [isConfigured, setIsConfigured] = useState(false)

  useEffect(() => {
    const userId = import.meta.env.VITE_USER_ID
    const apiKey = import.meta.env.VITE_API_KEY
    const privateKeyPem = import.meta.env.VITE_PRIVATE_KEY_PEM

    setIsConfigured(!!(userId && apiKey && privateKeyPem))
  }, [])

  if (!isConfigured) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-card rounded-lg border p-6 shadow-lg">
          <div className="flex items-center space-x-2 mb-4">
            <img 
              src="/noodle-logo.svg" 
              alt="Noodle" 
              className="h-8 w-auto"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-lg font-medium text-foreground">Configuração Necessária</h2>
            <p className="text-sm text-muted-foreground">
              Configure as variáveis de ambiente para usar o dashboard. Crie um arquivo <code>.env</code> baseado no <code>.env.example</code> com suas credenciais:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• <code>VITE_USER_ID</code> - Seu ID de usuário</li>
              <li>• <code>VITE_API_KEY</code> - Sua chave da API</li>
              <li>• <code>VITE_PRIVATE_KEY_PEM</code> - Sua chave privada</li>
              <li>• <code>VITE_API_BASE_URL</code> - URL da API (opcional)</li>
            </ul>
            <p className="text-xs text-muted-foreground">
              Após configurar, reinicie o servidor de desenvolvimento.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ApiProvider>
        <Router>
          <div className="flex h-screen bg-background">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
              <Header />
              <main className="flex-1 overflow-y-auto p-6">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/split" element={<Splits />} />
                  <Route path="/contacts" element={<Contacts />} />
                  <Route path="/contacts/:id" element={<ContactDetails />} />
                  <Route path="/receipts" element={<Receipts />} />
                  <Route path="/nf-validation" element={<NFValidation />} />
                  <Route path="/account-validation" element={<AccountValidation />} />
                  <Route path="/qr-codes" element={<QRCodes />} />
                  <Route path="/financial-institutions" element={<FinancialInstitutions />} />
                  <Route path="/pix-test-keys" element={<PixTestKeys />} />
                  <Route path="/webhooks" element={<Webhooks />} />
                  <Route path="/settings" element={<Settings />} />
                </Routes>
              </main>
            </div>
          </div>
          <Toaster />
        </Router>
      </ApiProvider>
    </QueryClientProvider>
  )
}

export default App
