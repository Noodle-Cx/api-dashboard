import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Badge } from '../components/ui/badge'
import { Key, Building } from 'lucide-react'

interface PixKey {
  key: string
  type: string
  holderName: string
  holderDocument: string
  accountNumber: string
  agency: string
  ispb: string
}

interface BankSection {
  code: string
  name: string
  ispb?: string
  keys: PixKey[]
}

const bankData: BankSection[] = [
  {
    code: '104',
    name: 'CAIXA ECONOMICA FEDERAL',
    keys: [
      {
        key: '+5568970000000',
        type: 'phone_number',
        holderName: 'Mock Person Name',
        holderDocument: '65322181032',
        accountNumber: '21837-5',
        agency: '4458',
        ispb: '360305'
      },
      {
        key: 'd6e2d611-6c68-4f84-9be5-962ad2f2bcb6',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '61295118092',
        accountNumber: '100091086-1',
        agency: '465',
        ispb: '360305'
      },
      {
        key: '61295118092',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '61295118092',
        accountNumber: '1300005670-8',
        agency: '4289',
        ispb: '360305'
      },
      {
        key: 'pix03@pix03.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '96969879003',
        accountNumber: '363214578-8',
        agency: '8615',
        ispb: '360305'
      },
      {
        key: '+5568911106520',
        type: 'phone_number',
        holderName: 'Mock Person Name',
        holderDocument: '66702118805',
        accountNumber: '100071086-1',
        agency: '465',
        ispb: '360305'
      },
      {
        key: '5e6ce02a-e0da-4d56-73b8-84f118b4f371',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '52720072800',
        accountNumber: '100061086-1',
        agency: '465',
        ispb: '360305'
      },
      {
        key: '52720072800',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '52720072800',
        accountNumber: '100071076-1',
        agency: '465',
        ispb: '360305'
      },
      {
        key: 'pix10@pix10.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '24182533410',
        accountNumber: '100071066-1',
        agency: '465',
        ispb: '360305'
      },
      {
        key: 'pix33@pix33.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '56151446887',
        accountNumber: '96764-6',
        agency: '919',
        ispb: '360305'
      },
      {
        key: '88253032978',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '88253032978',
        accountNumber: '96764-6',
        agency: '919',
        ispb: '360305'
      }
    ]
  },
  {
    code: '341',
    name: 'ITAÚ UNIBANCO S.A.',
    keys: [
      {
        key: '22156083070',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '22156083070',
        accountNumber: '19413-2',
        agency: '8534',
        ispb: '60701190'
      },
      {
        key: '96969879003',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '96969879003',
        accountNumber: '22110-1',
        agency: '8615',
        ispb: '60701190'
      },
      {
        key: '5e6ce06a-e0da-4d56-93b8-84f118b4f371',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '43135154025',
        accountNumber: '57980-4',
        agency: '5067',
        ispb: '60701190'
      },
      {
        key: 'pix11@pix11.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '66702118805',
        accountNumber: '86091-8',
        agency: '3101',
        ispb: '60701190'
      },
      {
        key: '24182533410',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '24182533410',
        accountNumber: '20467-1',
        agency: '5807',
        ispb: '60701190'
      },
      {
        key: 'pix07@pix07.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '11646288874',
        accountNumber: '33087-6',
        agency: '8872',
        ispb: '60701190'
      }
    ]
  },
  {
    code: '237',
    name: 'BCO BRADESCO S.A.',
    keys: [
      {
        key: '65322181032',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '65322181032',
        accountNumber: '1017372-2',
        agency: '1',
        ispb: '60746948'
      },
      {
        key: 'b9380607-dac6-4e17-8ca7-eb761e3aa1dd',
        type: 'random_key',
        holderName: 'José Alves',
        holderDocument: '24080025327',
        accountNumber: '0001000000000022279-9',
        agency: '1',
        ispb: '08744817'
      },
      {
        key: 'b9380607-dac6-4e17-8ca7-eb761e3aa1dd',
        type: 'random_key',
        holderName: 'José Alves',
        holderDocument: '24080025327',
        accountNumber: '0003000000000000288-9',
        agency: '1',
        ispb: '08744817'
      },
      {
        key: 'b9380607-dac6-4e17-8ca7-eb761e3aa1dd',
        type: 'random_key',
        holderName: 'José Alves',
        holderDocument: '24080025327',
        accountNumber: '0013000000000013609-9',
        agency: '1',
        ispb: '08744817'
      },
      {
        key: 'b9380607-dac6-4e17-8ca7-eb761e3aa1dd',
        type: 'random_key',
        holderName: 'José Alves',
        holderDocument: '24080025327',
        accountNumber: '1288000000884535174-9',
        agency: '1',
        ispb: '08744817'
      },
      {
        key: 'b9380607-dac6-4e17-8ca7-eb761e3aa1dd',
        type: 'random_key',
        holderName: 'José Alves',
        holderDocument: '24080025327',
        accountNumber: '3701000000593070593-9',
        agency: '1',
        ispb: '08744817'
      },
      {
        key: 'pix01@pix01.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '65322181032',
        accountNumber: '1017372-2',
        agency: '1',
        ispb: '60746948'
      },
      {
        key: 'pix01@pix01.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '65322181032',
        accountNumber: '1925255-8',
        agency: '3952',
        ispb: '60746948'
      },
      {
        key: 'pix12@pix12.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '11085087824',
        accountNumber: '1071659-4',
        agency: '427',
        ispb: '60746948'
      },
      {
        key: '5e6ce08a-e0da-4d56-93b8-84f118b4f371',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '66702118805',
        accountNumber: '1751795-3',
        agency: '6162',
        ispb: '60746948'
      },
      {
        key: '+5568911137576',
        type: 'phone_number',
        holderName: 'Mock Person Name',
        holderDocument: '82104056080',
        accountNumber: '1587784-7',
        agency: '1340',
        ispb: '60746948'
      }
    ]
  },
  {
    code: '33',
    name: 'BCO SANTANDER (BRASIL) S.A.',
    keys: [
      {
        key: '5e6ce05a-e0da-4d56-93b8-84f118b4f371',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '42759960030',
        accountNumber: '9206744-2',
        agency: '4187',
        ispb: '90400888'
      },
      {
        key: '34175131205',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '34175131205',
        accountNumber: '9206744-2',
        agency: '4187',
        ispb: '90400888'
      },
      {
        key: '5e6ce05a-e0da-4d56-53b8-74f118b4f371',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '11646288874',
        accountNumber: '9206744-2',
        agency: '4187',
        ispb: '90400888'
      },
      {
        key: '82104056080',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '82104056080',
        accountNumber: '2850903-2',
        agency: '214',
        ispb: '90400888'
      }
    ]
  },
  {
    code: '77',
    name: 'BANCO INTER',
    ispb: '416968',
    keys: [
      {
        key: '22156083070',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '22156083070',
        accountNumber: '4810813-8',
        agency: '1',
        ispb: '416968'
      },
      {
        key: 'pix13@pix13.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '43135154025',
        accountNumber: '4830813-8',
        agency: '1',
        ispb: '416968'
      },
      {
        key: '66702118805',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '66702118805',
        accountNumber: '4820813-8',
        agency: '1',
        ispb: '416968'
      },
      {
        key: '5e6ce05a-e0da-4d56-93b7-84f118b4f371',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '24182533410',
        accountNumber: '4850813-8',
        agency: '1',
        ispb: '416968'
      },
      {
        key: '+5568911168384',
        type: 'phone_number',
        holderName: 'Mock Person Name',
        holderDocument: '17413005255',
        accountNumber: '4850813-8',
        agency: '1',
        ispb: '416968'
      },
      {
        key: 'pix06@pix06.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '81035632691',
        accountNumber: '4750813-8',
        agency: '1',
        ispb: '416968'
      },
      {
        key: 'pix31@pix31.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '55125236780',
        accountNumber: '1768538-4',
        agency: '2960',
        ispb: '416968'
      },
      {
        key: '8501216b-d676-4927-be65-060d3d4394fb',
        type: 'random_key',
        holderName: 'Mocked Enterprise S.A',
        holderDocument: '40008675000100',
        accountNumber: '1049122-2',
        agency: '1',
        ispb: '416968'
      },
      {
        key: 'pix_key@mockenterprise.com.br',
        type: 'email',
        holderName: 'Mocked Enterprise S.A',
        holderDocument: '40008675000100',
        accountNumber: '1049122-2',
        agency: '1',
        ispb: '416968'
      },
      {
        key: '40008675000100',
        type: 'cnpj',
        holderName: 'Mocked Enterprise S.A',
        holderDocument: '40008675000100',
        accountNumber: '1049122-2',
        agency: '1',
        ispb: '416968'
      },
      {
        key: '+5568956720123',
        type: 'phone_number',
        holderName: 'Mocked Enterprise S.A',
        holderDocument: '40008675000100',
        accountNumber: '1049122-2',
        agency: '1',
        ispb: '416968'
      }
    ]
  },
  {
    code: '260',
    name: 'NU PAGAMENTOS - IP',
    keys: [
      {
        key: 'pix04@pix04.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '69017362073',
        accountNumber: '81648459-8',
        agency: '1',
        ispb: '18236120'
      },
      {
        key: 'pix09@pix09.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '34175131205',
        accountNumber: '81538459-8',
        agency: '1',
        ispb: '18236120'
      },
      {
        key: '5e6ce01a-e0da-4d56-93b8-44f118b4f371',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '17413005255',
        accountNumber: '81548459-8',
        agency: '1',
        ispb: '18236120'
      },
      {
        key: '+5568911186420',
        type: 'phone_number',
        holderName: 'Mock Person Name',
        holderDocument: '81035632691',
        accountNumber: '81538459-8',
        agency: '1',
        ispb: '18236120'
      },
      {
        key: 'pix32@pix32.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '56151446887',
        accountNumber: '293201-6',
        agency: '2811',
        ispb: '18236120'
      }
    ]
  },
  {
    code: '336',
    name: 'BCO C6 S.A.',
    keys: [
      {
        key: 'dbbf965d-677c-49ff-b9da-5131da1505f3',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '65322181032',
        accountNumber: '1019902-6',
        agency: '1',
        ispb: '31872495'
      },
      {
        key: '5e6ce07a-e0da-4d56-93b8-84f118b4f371',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '11085087824',
        accountNumber: '1018902-6',
        agency: '1',
        ispb: '31872495'
      },
      {
        key: '11646288874',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '11646288874',
        accountNumber: '1017902-6',
        agency: '1',
        ispb: '31872495'
      }
    ]
  },
  {
    code: '403',
    name: 'CORA SCD S.A.',
    keys: [
      {
        key: '39284100000000',
        type: 'cnpj',
        holderName: 'Parcela Mais',
        holderDocument: '39284100000000',
        accountNumber: '1708315-8',
        agency: '1',
        ispb: '37880206'
      }
    ]
  },
  {
    code: '422',
    name: 'BCO SAFRA S.A.',
    keys: [
      {
        key: 'pix02@pix02.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '69017362073',
        accountNumber: '364522-5',
        agency: '284',
        ispb: '58160789'
      },
      {
        key: 'pix08@pix08.com',
        type: 'email',
        holderName: 'Mock Person Name',
        holderDocument: '34175131205',
        accountNumber: '264522-5',
        agency: '284',
        ispb: '58160789'
      },
      {
        key: '+5568911106070',
        type: 'phone_number',
        holderName: 'Mock Person Name',
        holderDocument: '11646288874',
        accountNumber: '354522-5',
        agency: '284',
        ispb: '58160789'
      },
      {
        key: '53465252110',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '53465252110',
        accountNumber: '364422-5',
        agency: '284',
        ispb: '58160789'
      },
      {
        key: '+5568911122488',
        type: 'phone_number',
        holderName: 'Mock Person Name',
        holderDocument: '10632271',
        accountNumber: '1558321-5',
        agency: '907',
        ispb: '58160789'
      }
    ]
  },
  {
    code: '655',
    name: 'BCO VOTORANTIM S.A.',
    keys: [
      {
        key: '5301321099',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '5301321099',
        accountNumber: '622660113-8',
        agency: '1111',
        ispb: '59588111'
      }
    ]
  },
  {
    code: '',
    name: 'DOCK SOLUCOES EM MEIOS DE PAGAMENTO S A',
    keys: [
      {
        key: '+5568911165580',
        type: 'phone_number',
        holderName: 'Mock Person Name',
        holderDocument: '53465252110',
        accountNumber: '622470112-8',
        agency: '1111',
        ispb: '8744817'
      },
      {
        key: '17413005255',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '17413005255',
        accountNumber: '622450112-8',
        agency: '1111',
        ispb: '8744817'
      },
      {
        key: '81035632691',
        type: 'cpf',
        holderName: 'Mock Person Name',
        holderDocument: '81035632691',
        accountNumber: '622450113-8',
        agency: '1111',
        ispb: '8744817'
      },
      {
        key: '5e6ce05a-e0da-4d56-93b8-64f118b4f371',
        type: 'random_key',
        holderName: 'Mock Person Name',
        holderDocument: '81035632691',
        accountNumber: '622650113-8',
        agency: '1111',
        ispb: '8744817'
      }
    ]
  },
  {
    code: '',
    name: 'COMPANHIA GLOBAL DE SOLUCOES E SERVICOS DE PAGAMENTOS S.A.',
    keys: [
      {
        key: '96755229091',
        type: 'cpf',
        holderName: 'Teste sem Compe',
        holderDocument: '96755229091',
        accountNumber: '1444301-8',
        agency: '1',
        ispb: '32024691'
      }
    ]
  }
]

const getKeyTypeBadge = (type: string) => {
  const typeMap: Record<string, { label: string; variant: 'default' | 'secondary' | 'outline' }> = {
    cpf: { label: 'CPF', variant: 'default' },
    cnpj: { label: 'CNPJ', variant: 'default' },
    email: { label: 'E-mail', variant: 'secondary' },
    phone_number: { label: 'Telefone', variant: 'secondary' },
    random_key: { label: 'Aleatória', variant: 'outline' }
  }
  
  const config = typeMap[type] || { label: type, variant: 'outline' as const }
  return <Badge variant={config.variant}>{config.label}</Badge>
}

export function PixTestKeys() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Chaves PIX para Testes em Homologação</h2>
        <p className="text-muted-foreground">
          Chaves PIX mockadas da QI Tech para uso em ambiente de sandbox
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Key className="h-5 w-5" />
            <span>Sobre as Chaves de Teste</span>
          </CardTitle>
          <CardDescription>
            Estas chaves PIX são fornecidas pela QI Tech para testes em ambiente de homologação. 
            Use-as para validar integrações PIX sem afetar dados reais.
          </CardDescription>
        </CardHeader>
      </Card>

      {bankData.map((bank, index) => (
        <Card key={index}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Building className="h-5 w-5" />
              <span>
                {bank.code && `${bank.code} - `}{bank.name}
              </span>
            </CardTitle>
            {bank.ispb && (
              <CardDescription>
                ISPB: {bank.ispb}
              </CardDescription>
            )}
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2 font-medium">Chave PIX</th>
                    <th className="text-left p-2 font-medium">Tipo</th>
                    <th className="text-left p-2 font-medium">Nome do Titular</th>
                    <th className="text-left p-2 font-medium">Documento</th>
                    <th className="text-left p-2 font-medium">Conta</th>
                    <th className="text-left p-2 font-medium">Agência</th>
                    <th className="text-left p-2 font-medium">ISPB</th>
                  </tr>
                </thead>
                <tbody>
                  {bank.keys.map((key, keyIndex) => (
                    <tr key={keyIndex} className="border-b hover:bg-muted/50">
                      <td className="p-2 font-mono text-xs break-all max-w-xs">{key.key}</td>
                      <td className="p-2">{getKeyTypeBadge(key.type)}</td>
                      <td className="p-2">{key.holderName}</td>
                      <td className="p-2 font-mono text-xs">{key.holderDocument}</td>
                      <td className="p-2 font-mono text-xs">{key.accountNumber}</td>
                      <td className="p-2">{key.agency}</td>
                      <td className="p-2 font-mono text-xs">{key.ispb}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
