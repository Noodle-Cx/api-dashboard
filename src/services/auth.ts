import CryptoJS from 'crypto-js'

export interface AuthConfig {
  baseUrl: string
  userId: string
  apiKey: string
  privateKeyPem: string
}

export class AuthService {
  private config: AuthConfig

  constructor(config: AuthConfig) {
    this.config = config
  }

  private async importPrivateKey(pemKey: string): Promise<CryptoKey> {
    const isSecFormat = pemKey.includes('-----BEGIN EC PRIVATE KEY-----')
    const isPkcs8Format = pemKey.includes('-----BEGIN PRIVATE KEY-----')
    
    if (isSecFormat) {
      throw new Error('Formato de chave SEC1 detectado. Por favor, converta para PKCS#8 usando: openssl pkcs8 -topk8 -inform PEM -outform PEM -nocrypt -in sua_chave.pem -out chave_pkcs8.pem')
    }
    
    if (!isPkcs8Format) {
      throw new Error('Formato de chave privada inválido. Esperado: -----BEGIN PRIVATE KEY----- (PKCS#8)')
    }
    
    const pemHeader = '-----BEGIN PRIVATE KEY-----'
    const pemFooter = '-----END PRIVATE KEY-----'
    const pemContents = pemKey
      .replace(pemHeader, '')
      .replace(pemFooter, '')
      .replace(/\s/g, '')
    
    try {
      const binaryDer = Uint8Array.from(atob(pemContents), c => c.charCodeAt(0))
      
      return await window.crypto.subtle.importKey(
        'pkcs8',
        binaryDer,
        {
          name: 'ECDSA',
          namedCurve: 'P-256'
        },
        false,
        ['sign']
      )
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error)
      throw new Error(`Erro ao importar chave privada: ${errorMessage}. Verifique se a chave está no formato PKCS#8 correto.`)
    }
  }

  private async signJWT(header: string, payload: string, privateKey: CryptoKey): Promise<string> {
    const message = `${header}.${payload}`
    const encoder = new TextEncoder()
    const data = encoder.encode(message)
    
    const signature = await window.crypto.subtle.sign(
      {
        name: 'ECDSA',
        hash: { name: 'SHA-256' }
      },
      privateKey,
      data
    )
    
    return this.base64UrlEncode(new Uint8Array(signature))
  }

  private base64UrlEncode(bytes: Uint8Array): string {
    const base64 = btoa(String.fromCharCode(...bytes))
    return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
  }

  private generateMD5Hash(data: string): string {
    return CryptoJS.MD5(data).toString()
  }

  async generateAuthHeader(method: string, url: string, body?: any): Promise<{ Authorization: string }> {
    try {
      let jsonBody = body ? JSON.stringify(body) : '{}'
      if (method == "GET") {
        jsonBody = "{}"
        if (body && Object.keys(body).length > 0) {
          url = url + '?' + new URLSearchParams(body as any).toString();
        }
      }
      const bodyMd5Hash = this.generateMD5Hash(jsonBody)
      const timestamp = new Date().toISOString()

      const jwtHeader = {
        typ: 'JWT',
        alg: 'ES256'
      }

      const jwtPayload = {
        payload_md5: bodyMd5Hash,
        timestamp: timestamp,
        method: method,
        url: url,
        user_id: this.config.userId,
        api_key: this.config.apiKey
      }

      const encodedHeader = this.base64UrlEncode(
        new TextEncoder().encode(JSON.stringify(jwtHeader))
      )
      const encodedPayload = this.base64UrlEncode(
        new TextEncoder().encode(JSON.stringify(jwtPayload))
      )

      const privateKey = await this.importPrivateKey(this.config.privateKeyPem)
      const signature = await this.signJWT(encodedHeader, encodedPayload, privateKey)

      const token = `${encodedHeader}.${encodedPayload}.${signature}`

      return { Authorization: token }
    } catch (error) {
      console.error('Erro ao gerar token JWT:', error)
      const errorMessage = error instanceof Error ? error.message : String(error)
      if (errorMessage.includes('chave privada') || errorMessage.includes('atob')) {
        throw new Error(`Erro de formato de chave privada: ${errorMessage}`)
      }
      throw new Error('Falha na autenticação')
    }
  }

  updateConfig(config: Partial<AuthConfig>) {
    this.config = { ...this.config, ...config }
  }
}
