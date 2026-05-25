import Link from 'next/link'

export const metadata = {
  title: 'Tarifs',
  description: 'Découvrez nos offres TaskFlow. Gratuit, Pro ou Enterprise — trouvez le plan qui correspond à vos besoins.',
}

export default function Pricing() {
  const plans = [
    {
      name: 'Gratuit',
      price: '0',
      desc: 'Parfait pour démarrer',
      color: 'border-gray-200',
      features: ['5 projets', '3 membres', '1GB de stockage', 'Support communautaire'],
      cta: 'Commencer gratuitement',
      highlight: false,
    },
    {
      name: 'Pro',
      price: '12',
      desc: 'Pour les équipes ambitieuses',
      color: 'border-indigo-500',
      features: ['Projets illimités', '20 membres', '50GB de stockage', 'Support prioritaire', 'Analytics avancés', 'Intégrations'],
      cta: 'Essayer 14 jours gratuit',
      highlight: true,
    },
    {
      name: 'Enterprise',
      price: '49',
      desc: 'Pour les grandes organisations',
      color: 'border-gray-200',
      features: ['Tout du plan Pro', 'Membres illimités', 'Stockage illimité', 'Support dédié 24/7', 'SSO & SAML', 'SLA garanti'],
      cta: 'Contacter les ventes',
      highlight: false,
    },
  ]

  return (
    <main className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Des tarifs simples et transparents
          </h1>
          <p className="text-xl text-gray-500">
            Commencez gratuitement, évoluez selon vos besoins.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl border-2 ${plan.color} p-8 ${plan.highlight ? 'shadow-xl scale-105' : 'shadow-sm'} transition-all`}
            >
              {plan.highlight && (
                <span className="bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4 inline-block">
                  ⭐ Le plus populaire
                </span>
              )}
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{plan.name}</h2>
              <p className="text-gray-400 text-sm mb-6">{plan.desc}</p>
              <div className="mb-8">
                <span className="text-5xl font-bold text-gray-900">{plan.price}€</span>
                <span className="text-gray-400 text-sm">/mois</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-green-500">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`block text-center py-3 rounded-xl font-semibold transition-colors ${
                  plan.highlight
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}