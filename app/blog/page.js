import Link from 'next/link'

export const metadata = {
  title: 'Blog',
  description: 'Découvrez nos articles sur la productivité, le développement et les bonnes pratiques.',
}

async function getArticles() {
  try {
    const res = await fetch('http://localhost:3000/api/articles', {
      next: { revalidate: 60 }
    })
    if (!res.ok) return []
    return res.json()
  } catch {
    return []
  }
}

export default async function Blog() {
  const articles = await getArticles()

  return (
    <main className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog TaskFlow</h1>
          <p className="text-gray-500">Conseils, tutoriels et actualités sur la productivité.</p>
        </div>

        {articles.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p>Aucun article disponible pour le moment.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {articles.map(article => (
              <div
                key={article.id}
                className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md hover:border-indigo-100 transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-indigo-50 text-indigo-600 text-xs font-medium px-3 py-1 rounded-full">
                    {article.category?.name}
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{article.title}</h2>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{article.content}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span>✍️ {article.author?.username}</span>
                    <span>•</span>
                    <span>{new Date(article.createdAt).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <span className="text-indigo-500 text-sm font-medium">Lire →</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}