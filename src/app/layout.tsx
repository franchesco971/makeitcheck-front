import type { Metadata } from 'next'
import '../index.css'
import { Providers } from './providers'
import ProtectedRoute from '../components/ProtectedRoute'

export const metadata: Metadata = {
  title: 'MakeItCheck',
  description: 'Application de gestion de projets',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body>
        <Providers>
          <ProtectedRoute>
            {children}
          </ProtectedRoute>
        </Providers>
      </body>
    </html>
  )
}
