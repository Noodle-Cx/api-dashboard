import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../lib/utils'
import { 
  LayoutDashboard, 
  Split, 
  Users, 
  Receipt, 
  Settings,
  FileText,
  CreditCard,
  QrCode,
  Building,
  Webhook,
  Key
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Splits', href: '/split', icon: Split },
  { name: 'Contatos', href: '/contacts', icon: Users },
  { name: 'Comprovantes', href: '/receipts', icon: Receipt },
]

const validationNavigation = [
  { name: 'Nota Fiscal', href: '/nf-validation', icon: FileText },
  { name: 'Conta Bancária', href: '/account-validation', icon: CreditCard },
]

const pixNavigation = [
  { name: 'QR Codes', href: '/qr-codes', icon: QrCode },
  { name: 'Instituições', href: '/financial-institutions', icon: Building },
  { name: 'Chaves de Teste', href: '/pix-test-keys', icon: Key },
]

const configNavigation = [
  { name: 'Webhooks', href: '/webhooks', icon: Webhook },
  { name: 'Configurações', href: '/settings', icon: Settings },
]

export function Sidebar() {
  const location = useLocation()

  const renderNavSection = (items: typeof navigation, title?: string) => (
    <div className="space-y-2">
      {title && (
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            {title}
          </h2>
        </div>
      )}
      {items.map((item) => {
        const isActive = location.pathname === item.href
        return (
          <Link
            key={item.name}
            to={item.href}
            className={cn(
              'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-accent'
            )}
          >
            <item.icon className="mr-3 h-4 w-4" />
            {item.name}
          </Link>
        )
      })}
    </div>
  )

  return (
    <div className="flex flex-col w-64 bg-card border-r">
      <div className="flex items-center h-16 px-6 border-b">
        <img 
          src="/noodle-logo.svg" 
          alt="Noodle" 
          className="h-8 w-auto mr-3"
        />
      </div>
      <nav className="flex-1 px-4 py-6 space-y-4 overflow-y-auto">
        {renderNavSection(navigation)}
        {renderNavSection(validationNavigation, 'Validações')}
        {renderNavSection(pixNavigation, 'PIX')}
        {renderNavSection(configNavigation, 'Sistema')}
      </nav>
    </div>
  )
}
