'use client'
import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Cog,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react'
import { useLanguage } from '../../../context/LanguageContext'
import { LanguageSelector } from '../../../components/LanguajeSelector'
import { Toast } from '../../../components/Toast'

export default function LoginPage() {
  const { t } = useLanguage()
  const router = useRouter()

  // ESTADOS DEL FORMULARIO
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  // ESTADO PARA EL TOAST (Ya no usamos un string simple de error)
  const [toast, setToast] = useState<{
    message: string
    type: 'success' | 'error' | 'warn' | 'info'
  } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setToast(null)

    try {
      const response = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || t('login.error'))
      }

      localStorage.setItem('token', data.access_token)
      localStorage.setItem('user', JSON.stringify(data.user))

      setToast({ message: '¡Bienvenido! Redirigiendo...', type: 'success' })

      setTimeout(() => {
        router.push('/')
      }, 1500)
    } catch (err: any) {
      // Disparamos el toast con el error
      setToast({ message: err.message, type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen w-full flex bg-white font-sans">
      {/* TOAST FLOTANTE: No afecta el layout */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* LADO IZQUIERDO: Branding */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative flex-col justify-between p-16">
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full bg-blue-600 blur-[120px]" />
          <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-indigo-600 blur-[100px]" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-3 text-white mb-12">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20">
              <Cog size={28} className="animate-spin-slow text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter">
              Enterprise<span className="text-blue-500">Tools</span>
            </span>
          </div>
          <h1 className="text-6xl font-black text-white leading-tight mb-6">
            {t('login.totalControl')} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              {t('login.onePlace')}
            </span>
          </h1>
          <p className="text-slate-400 text-xl max-w-md font-medium">
            {t('login.subtitle')}
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-6 text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck size={20} className="text-emerald-500" />
            <span className="text-xs font-bold uppercase tracking-widest italic">
              ISO 27001 Certified
            </span>
          </div>
          <div className="h-4 w-px bg-slate-800" />
          <span className="text-xs font-medium italic">v2.4.0 - 2026</span>
        </div>
      </div>

      {/* LADO DERECHO: Formulario */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-24 relative">
        <div className="absolute top-8 right-8">
          <LanguageSelector />
        </div>

        <div className="w-full max-w-md space-y-10">
          <div className="space-y-2">
            <h2 className="text-4xl font-black text-slate-800 tracking-tight">
              {t('login.title')}
            </h2>
            <p className="text-slate-500 font-medium">
              Ingresa tus credenciales para continuar.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-1">
                {t('login.email')}
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={20}
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@empresa.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-[1.5rem] outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">
                  {t('login.password')}
                </label>
                <a
                  href="#"
                  className="text-xs font-bold text-blue-600 hover:underline transition-all"
                >
                  {t('login.forgot')}
                </a>
              </div>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={20}
                />
                <input
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  // CORRECCIÓN: text-slate-800 para contraste total
                  className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-[1.5rem] outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-slate-800"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white py-4 rounded-[1.5rem] font-black uppercase tracking-widest hover:bg-blue-600 disabled:bg-slate-400 disabled:cursor-not-allowed shadow-xl shadow-slate-200 hover:shadow-blue-200 transition-all flex items-center justify-center gap-2 group"
            >
              {loading ? t('login.signingIn') : t('login.button')}
              {!loading && (
                <ChevronRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              )}
            </button>
          </form>

          <div className="pt-8 border-t border-slate-100 flex items-center justify-center gap-2">
            <ShieldCheck className="text-slate-300" size={16} />
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">
              {t('login.footer')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
