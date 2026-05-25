export const metadata = {
  title: 'Contact',
  description: 'Contactez l\'équipe TaskFlow. Nous répondons en moins de 24h.',
}

export default function Contact() {
  return (
    <main className="py-24 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Contactez-nous</h1>
          <p className="text-gray-500">Notre équipe vous répond en moins de 24h.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
                <input
                  type="text"
                  placeholder="John"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nom</label>
                <input
                  type="text"
                  placeholder="Doe"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sujet</label>
              <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors">
                <option>Question générale</option>
                <option>Support technique</option>
                <option>Facturation</option>
                <option>Partenariat</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
              <textarea
                rows={5}
                placeholder="Décrivez votre demande..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-colors resize-none"
              />
            </div>

            <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-semibold hover:bg-indigo-700 transition-colors">
              Envoyer le message
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-8">
          {[
            { icon: '📧', label: 'Email', value: 'hello@taskflow.app' },
            { icon: '💬', label: 'Chat', value: 'Lun-Ven 9h-18h' },
            { icon: '📞', label: 'Téléphone', value: '+1 (555) 000-0000' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl p-4 text-center border border-gray-100">
              <span className="text-2xl block mb-2">{item.icon}</span>
              <p className="text-xs font-medium text-gray-500">{item.label}</p>
              <p className="text-xs text-gray-700 mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}