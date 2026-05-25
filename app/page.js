import Link from 'next/link'

export const metadata = {
  title: 'TaskFlow — Gérez vos tâches simplement',
  description: 'Boostez votre productivité avec TaskFlow. Organisez, priorisez et collaborez en temps réel.',
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-50 to-white py-24 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="bg-indigo-100 text-indigo-600 text-sm font-medium px-4 py-1 rounded-full">
            🚀 Nouveau — TaskFlow 2.0 est disponible
          </span>
          <h1 className="text-5xl font-bold text-gray-900 mt-6 mb-6 leading-tight">
            Gérez vos tâches<br />
            <span className="text-indigo-600">simplement et efficacement</span>
          </h1>
          <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
            TaskFlow vous aide à organiser votre travail, prioriser vos tâches
            et collaborer avec votre équipe en temps réel.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="#" className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-indigo-700 transition-colors">
              Commencer gratuitement
            </Link>
            <Link href="/pricing" className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold border border-gray-200 hover:border-indigo-300 transition-colors">
              Voir les tarifs
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Tout ce dont vous avez besoin
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '📋', title: 'Organisation intuitive', desc: 'Créez des listes, des tableaux Kanban et des sprints en quelques clics.' },
              { icon: '⚡', title: 'Temps réel', desc: 'Collaborez avec votre équipe instantanément. Les changements sont synchronisés en direct.' },
              { icon: '📊', title: 'Analytics avancés', desc: 'Suivez la productivité de votre équipe avec des rapports détaillés et des graphiques.' },
              { icon: '🔔', title: 'Notifications intelligentes', desc: 'Recevez les bonnes notifications au bon moment sans être submergé.' },
              { icon: '🔒', title: 'Sécurité enterprise', desc: 'Vos données sont chiffrées et hébergées en Europe conformément au RGPD.' },
              { icon: '🔗', title: 'Intégrations', desc: 'Connectez TaskFlow à Slack, GitHub, Google Drive et plus de 50 autres outils.' },
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-xl border border-gray-100 hover:border-indigo-100 hover:shadow-md transition-all">
                <span className="text-3xl mb-4 block">{feature.icon}</span>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-16">
            Ils nous font confiance
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sophie M.', role: 'Product Manager', text: 'TaskFlow a transformé la façon dont notre équipe travaille. On a gagné 2h par jour.' },
              { name: 'Thomas L.', role: 'CTO', text: 'La meilleure app de gestion de tâches que j\'ai utilisée. Simple, rapide et puissante.' },
              { name: 'Camille R.', role: 'Designer', text: 'Enfin un outil qui ne me complique pas la vie. L\'interface est magnifique.' },
            ].map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-gray-600 mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-gray-800">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 bg-indigo-600">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Prêt à booster votre productivité ?
          </h2>
          <p className="text-indigo-200 mb-10 text-lg">
            Rejoignez plus de 10 000 équipes qui utilisent TaskFlow au quotidien.
          </p>
          <Link href="/pricing" className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
            Commencer gratuitement
          </Link>
        </div>
      </section>
    </main>
  )
}
