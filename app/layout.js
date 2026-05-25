import { Geist } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'

const geist = Geist({ subsets: ['latin'] })

export const metadata = {
  title: {
    default: 'TaskFlow — Gérez vos tâches simplement',
    template: '%s | TaskFlow'
  },
  description: 'TaskFlow est une app de gestion de tâches moderne qui booste votre productivité. Organisez, priorisez et collaborez en temps réel.',
  keywords: ['gestion de tâches', 'productivité', 'todo', 'collaboration', 'TaskFlow'],
  authors: [{ name: 'Stéphane' }],
  openGraph: {
    title: 'TaskFlow — Gérez vos tâches simplement',
    description: 'Boostez votre productivité avec TaskFlow.',
    url: 'https://taskflow.app',
    siteName: 'TaskFlow',
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TaskFlow — Gérez vos tâches simplement',
    description: 'Boostez votre productivité avec TaskFlow.',
  },
  robots: {
    index: true,
    follow: true,
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className={geist.className}>
        <Navbar />
        {children}
      </body>
    </html>
  )
}