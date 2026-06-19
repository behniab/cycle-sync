'use client'

import { useState, useEffect } from 'react'
import { Loader2, Save } from 'lucide-react'

const MASK = '••••••••••••••••'

export default function SettingsPage() {
  const [businessName, setBusinessName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/settings').then(r => r.json()).then(({ settings }) => {
      if (!settings) return
      setBusinessName(settings.business_name ?? '')
      setEmail(settings.business_email ?? '')
      setPhone(settings.business_phone ?? '')
      setApiKey(settings.anthropic_api_key ? MASK : '')
    })
  }, [])

  async function save(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true); setMsg(null)
    const body: Record<string, string> = { business_name: businessName, business_email: email, business_phone: phone }
    if (apiKey && apiKey !== MASK) body.anthropic_api_key = apiKey
    const res = await fetch('/api/settings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    setMsg(res.ok ? 'Saved' : 'Error saving')
    setSaving(false)
    setTimeout(() => setMsg(null), 3000)
  }

  return (
    <div className="p-8 max-w-xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>
      <form onSubmit={save} className="space-y-5 bg-white rounded-xl border p-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
          <input value={businessName} onChange={e => setBusinessName(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input value={phone} onChange={e => setPhone(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Anthropic API Key</label>
          <input type="password" value={apiKey} onChange={e => setApiKey(e.target.value)}
            placeholder="sk-ant-..."
            className="w-full border rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-cyan-400" />
        </div>
        <div className="flex items-center gap-3 pt-2">
          <button type="submit" disabled={saving}
            className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white text-sm px-4 py-2 rounded-lg font-medium transition disabled:opacity-50">
            {saving && <Loader2 className="w-4 h-4 animate-spin" />}
            <Save className="w-4 h-4" /> Save
          </button>
          {msg && <span className="text-sm text-gray-500">{msg}</span>}
        </div>
      </form>
    </div>
  )
}
