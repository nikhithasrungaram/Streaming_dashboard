import './globals.css'
import Link from 'next/link'

export const metadata = {
  title: 'Streaming Dashboard',
  description: 'A small streaming dashboard'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="fixed top-0 left-0 right-0 bg-black bg-opacity-60 z-50">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/"><span className="text-white font-bold text-xl">StreamBit</span></Link>
            <nav className="space-x-4">
              <Link href="/" className="text-gray-300 hover:text-white">Home</Link>
              <a className="text-gray-300 hover:text-white">Browse</a>
              <a className="text-gray-300 hover:text-white">My List</a>
            </nav>
          </div>
        </header>
        <main className="pt-20">
          {children}
        </main>
      </body>
    </html>
  )
}
