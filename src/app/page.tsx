import Link from 'next/link'
import { Droplets, ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-cyan-600/10 rounded-full blur-[120px]" />
      </div>

      <nav className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-gray-950/80 border-b border-white/5">
        <div className="flex items-center gap-2.5 font-bold text-lg">
          <div className="w-7 h-7 bg-cyan-500 rounded-lg flex items-center justify-center">
            <Droplets className="w-3.5 h-3.5 text-white" />
          </div>
          Cycle Sync
        </div>
        <Link href="/auth/signin" className="text-sm text-gray-400 hover:text-white transition font-medium">
          Admin
        </Link>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 relative">
        <div className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm px-4 py-1.5 rounded-full mb-8 font-medium">
          <Droplets className="w-4 h-4" /> Cycle Sync
        </div>

        <h1 className="text-6xl sm:text-7xl font-bold leading-tight tracking-tight mb-6">
          Coming<br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-300 to-cyan-500 bg-clip-text text-transparent">
            soon.
          </span>
        </h1>

        <p className="text-xl text-gray-400 max-w-lg mx-auto mb-12 leading-relaxed">
          Something new is on its way.
        </p>

        <Link href="/auth/signin"
          className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-4 rounded-xl font-semibold transition shadow-lg shadow-cyan-500/20">
          Admin Login <ArrowRight className="w-5 h-5" />
        </Link>
      </main>
    </div>
  )
}
