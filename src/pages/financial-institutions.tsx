import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useApi } from '../context/api-context'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Badge } from '../components/ui/badge'
import { Skeleton } from '../components/ui/skeleton'
import { Building, Search } from 'lucide-react'
import { FinancialInstitution } from '../types/api'

export function FinancialInstitutions() {
  const { apiClient } = useApi()
  const [searchTerm, setSearchTerm] = useState('')

  const { data: institutions, isLoading, error } = useQuery({
    queryKey: ['financial-institutions', searchTerm],
    queryFn: () => apiClient?.getFinancialInstitutions(searchTerm || undefined) || Promise.resolve([]),
    enabled: !!apiClient
  })

  const filteredInstitutions = institutions?.filter((institution: FinancialInstitution) =>
    institution.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    institution.short_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    institution.compe_number?.includes(searchTerm) ||
    institution.ispb_number?.includes(searchTerm)
  ) || []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Instituições Financeiras</h2>
        <p className="text-muted-foreground">
          Lista de bancos e instituições financeiras disponíveis para PIX
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Buscar Instituições</CardTitle>
          <CardDescription>
            Pesquise por nome, código COMPE ou ISPB
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="search">Buscar</Label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Digite o nome da instituição, código COMPE ou ISPB..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Building className="h-5 w-5" />
            <span>Instituições Encontradas</span>
            {!isLoading && (
              <Badge variant="secondary">
                {filteredInstitutions.length} instituições
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-5 w-16" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-4 w-28" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">Erro ao carregar instituições financeiras</p>
            </div>
          ) : filteredInstitutions.length === 0 ? (
            <div className="text-center py-8">
              <Building className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {searchTerm ? 'Nenhuma instituição encontrada para sua busca' : 'Nenhuma instituição disponível'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredInstitutions.map((institution: FinancialInstitution) => (
                <div key={institution.ispb_number || institution.name} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium">{institution.name}</h3>
                    <div className="flex items-center space-x-2">
                      <Badge variant={institution.is_active ? 'default' : 'secondary'}>
                        {institution.is_active ? 'Ativo' : 'Inativo'}
                      </Badge>
                      {institution.is_compe_participant && (
                        <Badge variant="outline">COMPE</Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    {institution.short_name && (
                      <div>
                        <span className="font-medium">Nome Curto:</span>
                        <p className="text-muted-foreground">{institution.short_name}</p>
                      </div>
                    )}
                    
                    {institution.compe_number && (
                      <div>
                        <span className="font-medium">Código COMPE:</span>
                        <p className="text-muted-foreground">{institution.compe_number}</p>
                      </div>
                    )}
                    
                    {institution.ispb_number && (
                      <div>
                        <span className="font-medium">ISPB:</span>
                        <p className="text-muted-foreground">{institution.ispb_number}</p>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mt-2">
                    <div>
                      <span className="font-medium">Criado em:</span>
                      <p className="text-muted-foreground">
                        {new Date(institution.created_at).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    
                    <div>
                      <span className="font-medium">Atualizado em:</span>
                      <p className="text-muted-foreground">
                        {new Date(institution.updated_at).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
