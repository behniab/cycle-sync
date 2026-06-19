import Link from 'next/link'
import { Droplets, LayoutDashboard, Settings } from 'lucide-react'

const NAV = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      <aside className="w-60 bg-white border-r flex flex-col shrink-0">
        <div className="px-6 py-5 border-b">
          <Link href="/" className="flex items-center gap-2 font-bold text-cyan-600">
            <div className="w-7 h-7 bg-cyan-500 rounded-lg flex items-center justify-center">
              <Droplets className="w-3.5 h-3.5 text-white" />
            </div>
            Cycle Sync
          </Link>
          <p className="text-xs text-gray-400 mt-0.5">Admin</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition">
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}
