import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-indigo-600">
          ✅ TaskFlow
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm">
            Accueil
          </Link>
          <Link href="/pricing" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm">
            Tarifs
          </Link>
          <Link href="/blog" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm">
            Blog
          </Link>
          <Link href="/contact" className="text-gray-600 hover:text-indigo-600 transition-colors text-sm">
            Contact
          </Link>
          <Link href="#" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition-colors">
            Essai gratuit
          </Link>
        </div>
      </div>
    </nav>
  )
}