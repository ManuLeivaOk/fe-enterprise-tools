import React from 'react'
import ModernSidebar from '../../components/common/Sidebar'
import { LanguageSelector } from '../../components/common/LanguajeSelector'

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* 1. El Sidebar fijo a la izquierda */}
      <ModernSidebar />

      {/* 2. El contenedor del contenido principal */}
      <main className="flex-1 flex flex-col min-w-0 lg:pl-72 transition-all duration-300">
        {/* Opcional: Un Header superior para notificaciones o buscador */}
        <header className="h-16 border-b border-slate-200 bg-white/50 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center justify-end h-full px-8">
            <LanguageSelector />
          </div>
        </header>

        {/* 3. El contenido de tus páginas (Dashboard, Incidents, etc.) */}
        <div className="p-6 lg:p-10 max-w-7xl w-full">{children}</div>
      </main>
    </div>
  )
}
