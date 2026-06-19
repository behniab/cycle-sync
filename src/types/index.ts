export interface AppSettings {
  id?: number
  anthropic_api_key?: string
  business_name: string
  business_email?: string
  business_phone?: string
}

export interface User {
  id: string
  email: string
  role: 'admin' | 'user'
  created_at: string
}
