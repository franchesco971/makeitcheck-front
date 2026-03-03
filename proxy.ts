import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Routes publiques qui ne nécessitent pas d'authentification
const publicRoutes = ['/', '/login', '/register']

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Vérifier si c'est une route publique
  const isPublicRoute = publicRoutes.some(route => pathname === route || pathname.startsWith('/_next'))
  
  if (isPublicRoute) {
    return NextResponse.next()
  }
  
  // Pour les routes protégées, vérifier l'authentification côté client
  // Le proxy Next.js ne peut pas accéder à localStorage
  // On laisse passer et on gère la protection côté client
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    String.raw`/((?!api|_next/static|_next/image|favicon.ico|.*\.png|.*\.jpg|.*\.jpeg|.*\.gif|.*\.svg).*)`,
  ],
}
