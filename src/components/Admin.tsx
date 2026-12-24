import { useCallback, useEffect, useMemo, useState, type ReactNode, type FormEvent } from 'react'
import {
  ArrowLeft,
  LayoutDashboard,
  ShoppingBag,
  Share2,
  Lock,
  Eye,
  EyeOff,
  MessageCircle,
  Upload,
  RotateCcw,
  Save,
  KeyRound,
  TrendingUp,
  Users,
  Tags,
  Plus,
  Trash2,
  AlertTriangle,
  Cloud,
  CloudOff,
  ImagePlus,
  Star,
  X,
  RefreshCw,
} from 'lucide-react'
import { saveAdminPasswordToDevice, useConfig } from '../lib/config'
import type { FieldStats } from '../lib/cloud'
import { BarsChart, TrendChart, RankBars, TrendLegend } from './Charts'
import {
  uploadImage,
  deleteStoredImage,
  isImageRef,
  friendlyUploadError,
  registerSale,
} from '../lib/cloud'
import ResolvedImage from './ResolvedImage'
import { PROFILE, type Product } from '../data'

function Field({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
        {label}
      </span>
      {children}
    </label>
  )
}

const inputClass =
  'w-full rounded-lg border border-white/10 bg-ink-950/80 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-aqua-400'

function AdminLogin() {
  const { config, waLink, recordWhatsappClick } = useConfig()
  const [mode, setMode] = useState<'login' | 'recover'>('login')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState(false)

  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [recoverError, setRecoverError] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (password === config.adminPassword) {
      sessionStorage.setItem('modogym_admin_auth', '1')
      setError(false)
      window.location.reload()
    } else {
      setError(true)
    }
  }

  const openRecovery = () => {
    setMode('recover')
    setPassword('')
    setError(false)
    setNewPassword('')
    setConfirmPassword('')
    setRecoverError('')
    setShowNew(false)
  }

  const backToLogin = () => {
    setMode('login')
    setNewPassword('')
    setConfirmPassword('')
    setRecoverError('')
    setShowNew(false)
  }

  const recoverSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (newPassword.length < 4) {
      setRecoverError('La nueva contraseña debe tener al menos 4 caracteres.')
      return
    }
    if (newPassword !== confirmPassword) {
      setRecoverError('Las contraseñas no coinciden.')
      return
    }
    if (!saveAdminPasswordToDevice(newPassword)) {
      setRecoverError(
        'No se pudo guardar la contraseña en este navegador. Inténtalo de nuevo o pide ayuda por WhatsApp.'
      )
      return
    }
    sessionStorage.setItem('modogym_admin_auth', '1')
    window.location.reload()
  }

  const recoverMessage = waLink(
    'Hola, olvidé la contraseña del panel de administración de NovaSystec. Necesito ayuda para recuperarla.'
  )

  return (
    <div className="flex min-h-screen min-h-[100svh] items-center justify-center bg-grid px-4 py-10">
      <div className="neon-border w-full max-w-sm rounded-2xl bg-ink-900/90 p-8 backdrop-blur">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950">
          {mode === 'login' ? <Lock size={26} /> : <KeyRound size={26} />}
        </div>
        <h1 className="mt-5 text-center font-display text-2xl font-bold text-white">
          {mode === 'login' ? 'Panel de Administración' : 'Recuperar contraseña'}
        </h1>

        {mode === 'login' ? (
          <>
            <p className="mt-1 text-center text-sm text-zinc-400">
              Ingresa la contraseña para continuar.
            </p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <Field label="Contraseña">
                <div className="relative">
                  <input
                    type={show ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={inputClass}
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    aria-label={show ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  >
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </Field>

              {error && (
                <p className="text-sm font-medium text-rose-400">
                  Contraseña incorrecta. Intenta de nuevo.
                </p>
              )}

              <button
                type="submit"
                className="pressable w-full rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 py-3 font-semibold text-ink-950"
              >
                Entrar
              </button>
            </form>

            <button
              type="button"
              onClick={openRecovery}
              className="mt-4 w-full text-center text-sm font-medium text-aqua-300 transition-colors hover:text-aqua-200"
            >
              ¿Olvidaste tu contraseña?
            </button>
          </>
        ) : (
          <>
            <p className="mt-2 text-center text-sm leading-relaxed text-zinc-400">
              La contraseña del panel se guarda en este navegador. Puedes restablecerla aquí
              mismo o pedir ayuda por WhatsApp.
            </p>

            <form onSubmit={recoverSubmit} className="mt-6 space-y-4">
              <Field label="Nueva contraseña">
                <div className="relative">
                  <input
                    type={showNew ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => {
                      setNewPassword(e.target.value)
                      setRecoverError('')
                    }}
                    placeholder="Mínimo 4 caracteres"
                    className={inputClass}
                    autoFocus
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((v) => !v)}
                    aria-label={showNew ? 'Ocultar contraseñas' : 'Mostrar contraseñas'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  >
                    {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </Field>

              <Field label="Confirmar contraseña">
                <input
                  type={showNew ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value)
                    setRecoverError('')
                  }}
                  placeholder="Repite la contraseña"
                  className={inputClass}
                  autoComplete="new-password"
                />
              </Field>

              {recoverError && (
                <p className="text-sm font-medium text-rose-400">{recoverError}</p>
              )}

              <button
                type="submit"
                className="pressable flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 py-3 font-semibold text-ink-950"
              >
                <KeyRound size={17} />
                Guardar y entrar
              </button>
            </form>

            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs leading-relaxed text-zinc-400">
                ¿Prefieres que te ayudemos? Escríbenos por WhatsApp y te guiamos para recuperar
                el acceso.
              </p>
              <a
                href={recoverMessage}
                target="_blank"
                rel="noopener noreferrer"
                onClick={recordWhatsappClick}
                className="pressable mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-aqua-400/30 bg-aqua-500/10 px-4 py-2.5 text-sm font-semibold text-aqua-200 transition-colors hover:bg-aqua-500/15 hover:text-white"
              >
                <MessageCircle size={17} />
                Pedir ayuda por WhatsApp
              </a>
            </div>

            <button
              type="button"
              onClick={backToLogin}
              className="mt-5 flex w-full items-center justify-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-aqua-400"
            >
              <ArrowLeft size={15} />
              Volver a iniciar sesión
            </button>
          </>
        )}

        <a
          href="#"
          className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-zinc-500 transition-colors hover:text-aqua-400"
        >
          <ArrowLeft size={15} />
          Volver a la página
        </a>
      </div>
    </div>
  )
}

function dayKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`
}

const EMPTY_MAP: Record<string, number> = {}

function DashboardTab() {
  const { config, refreshStats, resetStats } = useConfig()
  const [cloudStats, setCloudStats] = useState<FieldStats | null>(null)
  const [period, setPeriod] = useState<'day' | 'month' | 'year'>('month')
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [refreshing, setRefreshing] = useState(false)
  const [resetConfirm, setResetConfirm] = useState(false)
  const [resetting, setResetting] = useState(false)
  const [resetMessage, setResetMessage] = useState('')
  const [saleProductId, setSaleProductId] = useState(() => config.products[0]?.id ?? '')
  const [saleAmount, setSaleAmount] = useState(() => String(config.products[0]?.price ?? ''))
  const [saleSaving, setSaleSaving] = useState(false)
  const [saleStatus, setSaleStatus] = useState<{ type: 'ok' | 'error'; text: string } | null>(
    null
  )

  const loadStats = useCallback(async () => {
    setRefreshing(true)
    try {
      const fresh = await refreshStats()
      if (fresh) setCloudStats(fresh)
      setLastUpdated(new Date())
    } finally {
      setRefreshing(false)
    }
  }, [refreshStats])

  useEffect(() => {
    if (config.products.length === 0) {
      if (saleProductId) setSaleProductId('')
      return
    }
    if (!config.products.some((p) => p.id === saleProductId)) {
      setSaleProductId(config.products[0].id)
      setSaleAmount(String(config.products[0].price))
    }
  }, [config.products, saleProductId])

  const handleReset = async () => {
    setResetting(true)
    const ok = await resetStats()
    setResetting(false)
    setResetConfirm(false)
    if (ok) {
      await loadStats()
      setResetMessage('Estadísticas reiniciadas. El conteo comienza de nuevo desde hoy.')
    } else {
      setResetMessage('No se pudieron reiniciar las estadísticas. Revisa tu conexión e inténtalo de nuevo.')
    }
  }

  const handleSale = async (event: FormEvent) => {
    event.preventDefault()
    if (!saleProductId) {
      setSaleStatus({ type: 'error', text: 'Selecciona un producto.' })
      return
    }
    const amount = Number(saleAmount)
    if (saleAmount.trim() === '' || !Number.isFinite(amount) || amount < 0) {
      setSaleStatus({ type: 'error', text: 'Ingresa un monto válido.' })
      return
    }
    setSaleSaving(true)
    const ok = await registerSale(saleProductId, amount)
    setSaleSaving(false)
    if (ok) {
      setSaleStatus({ type: 'ok', text: 'Venta registrada correctamente.' })
      await loadStats()
    } else {
      setSaleStatus({ type: 'error', text: 'No se pudo registrar la venta. Revisa tu conexión.' })
    }
  }

  const handleSaleProductChange = (id: string) => {
    setSaleProductId(id)
    const product = config.products.find((p) => p.id === id)
    if (product) setSaleAmount(String(product.price))
    setSaleStatus(null)
  }

  useEffect(() => {
    void loadStats()
    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') void loadStats()
    }, 20000)
    const onFocus = () => void loadStats()
    const onVisibility = () => {
      if (document.visibilityState === 'visible') void loadStats()
    }
    window.addEventListener('focus', onFocus)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.clearInterval(interval)
      window.removeEventListener('focus', onFocus)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [loadStats])

  const totalViews = Object.values(config.productViews).reduce((a, b) => a + b, 0)
  const totalOrders = Object.values(config.orders ?? {}).reduce((a, b) => a + b, 0)

  const stats = [
    { label: 'Visitas', value: config.visits, icon: Users },
    { label: 'Clics en Pedir', value: totalOrders, icon: ShoppingBag },
    { label: 'Vistas de productos', value: totalViews, icon: TrendingUp },
    { label: 'Clics a WhatsApp', value: config.whatsappClicks, icon: MessageCircle },
  ]

  const salesCount = cloudStats?.salesCount ?? 0
  const salesTotal = cloudStats?.salesTotal ?? 0
  const salesToday = cloudStats?.salesByDay?.[dayKey(new Date())] ?? 0
  const sinceLabel = cloudStats?.since ? cloudStats.since.split('-').reverse().join('/') : null

  const visitsByDay = cloudStats?.visitsByDay ?? EMPTY_MAP
  const ordersByDay = cloudStats?.ordersByDay ?? EMPTY_MAP

  const dailyData = useMemo(() => {
    const out: { label: string; value: number }[] = []
    for (let i = 13; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = dayKey(d)
      out.push({
        label: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`,
        value: visitsByDay[key] ?? 0,
      })
    }
    return out
  }, [visitsByDay])

  const trendData = useMemo(() => {
    const out: { label: string; visits: number; orders: number }[] = []
    if (period === 'day') {
      for (let i = 13; i >= 0; i--) {
        const d = new Date()
        d.setDate(d.getDate() - i)
        const key = dayKey(d)
        out.push({
          label: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`,
          visits: visitsByDay[key] ?? 0,
          orders: ordersByDay[key] ?? 0,
        })
      }
    } else if (period === 'month') {
      for (let i = 11; i >= 0; i--) {
        const d = new Date()
        d.setMonth(d.getMonth() - i)
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
        let visits = 0
        let orders = 0
        for (const [k, v] of Object.entries(visitsByDay)) if (k.startsWith(key)) visits += v
        for (const [k, v] of Object.entries(ordersByDay)) if (k.startsWith(key)) orders += v
        out.push({
          label: `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getFullYear()).slice(2)}`,
          visits,
          orders,
        })
      }
    } else {
      for (let i = 3; i >= 0; i--) {
        const y = new Date().getFullYear() - i
        const key = String(y)
        let visits = 0
        let orders = 0
        for (const [k, v] of Object.entries(visitsByDay)) if (k.startsWith(key)) visits += v
        for (const [k, v] of Object.entries(ordersByDay)) if (k.startsWith(key)) orders += v
        out.push({ label: String(y), visits, orders })
      }
    }
    return out
  }, [period, visitsByDay, ordersByDay])

  const topViews = [...config.products]
    .map((p) => ({ label: p.name, value: config.productViews[p.id] ?? 0 }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)
  const topOrders = [...config.products]
    .map((p) => ({ label: p.name, value: config.orders?.[p.id] ?? 0 }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5)

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-white">Resumen de visitas</h2>
          <p className="mt-0.5 text-sm text-zinc-400">
            Se actualiza solo cada 20 segundos. Cada sesión de navegador cuenta como una visita.
            {sinceLabel
              ? ` Métricas desde ${sinceLabel}.`
              : ' Las visitas de prueba en desarrollo/local no se cuentan.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {lastUpdated && (
            <span className="text-xs text-zinc-500">
              Actualizado{' '}
              {lastUpdated.toLocaleTimeString('es-EC', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
              })}
            </span>
          )}
          <button
            type="button"
            onClick={() => void loadStats()}
            disabled={refreshing}
            className="pressable inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-zinc-200 transition-colors hover:border-aqua-400/60 hover:text-white disabled:opacity-60"
          >
            <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
            Actualizar
          </button>
          <button
            type="button"
            onClick={() => {
              setResetConfirm(true)
              setResetMessage('')
            }}
            className="pressable inline-flex items-center gap-2 rounded-xl border border-rose-400/25 px-4 py-2 text-sm font-semibold text-rose-300 transition-colors hover:border-rose-400/60"
          >
            <Trash2 size={15} />
            Reiniciar
          </button>
        </div>
      </div>

      {resetConfirm && (
        <div className="flex flex-col gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-100 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-rose-300" />
            <p>
              ¿Reiniciar todas las estadísticas? Se borrarán visitas, vistas de productos, clics
              en Pedir, clics a WhatsApp y ventas registradas. No se puede deshacer.
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setResetConfirm(false)}
              disabled={resetting}
              className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-zinc-200 transition-colors hover:border-white/30 disabled:opacity-60"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={() => void handleReset()}
              disabled={resetting}
              className="pressable rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {resetting ? 'Reiniciando…' : 'Sí, reiniciar todo'}
            </button>
          </div>
        </div>
      )}
      {resetMessage && <p className="text-sm font-medium text-aqua-300">{resetMessage}</p>}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="neon-border rounded-2xl bg-ink-900/80 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950">
                  <Icon size={20} />
                </span>
                <div>
                  <div className="font-display text-2xl font-bold text-white tabular-nums">
                    {s.value.toLocaleString()}
                  </div>
                  <div className="text-xs text-zinc-400">{s.label}</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="neon-border rounded-2xl bg-ink-900/80 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Ventas confirmadas
            </h3>
            <p className="mt-1 max-w-xl text-sm text-zinc-400">
              Registra aquí solo las ventas que ya se concretaron. Los “Clics en Pedir” son
              intentos de contacto y no se cuentan como ventas.
            </p>
          </div>
          <div className="flex gap-6 text-right">
            <div>
              <div className="font-display text-2xl font-bold tabular-nums text-white">
                {salesCount.toLocaleString()}
              </div>
              <div className="text-xs text-zinc-400">Ventas</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold tabular-nums text-aqua-300">
                ${salesTotal.toFixed(2)}
              </div>
              <div className="text-xs text-zinc-400">Total vendido</div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSale}
          className="mt-5 grid gap-3 sm:grid-cols-[1fr_160px_auto] sm:items-end"
        >
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Producto
            </span>
            <select
              className={inputClass}
              value={saleProductId}
              onChange={(event) => handleSaleProductChange(event.target.value)}
            >
              {config.products.map((product) => (
                <option key={product.id} value={product.id} className="bg-ink-900">
                  {product.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Monto (USD)
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              required
              className={inputClass}
              value={saleAmount}
              onChange={(event) => {
                setSaleAmount(event.target.value)
                setSaleStatus(null)
              }}
            />
          </label>
          <button
            type="submit"
            disabled={saleSaving || config.products.length === 0}
            className="pressable inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-5 py-2.5 text-sm font-semibold text-ink-950 disabled:opacity-60"
          >
            <Plus size={16} />
            {saleSaving ? 'Guardando…' : 'Registrar venta'}
          </button>
        </form>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
          <span>Ventas de hoy: ${salesToday.toFixed(2)}</span>
          {saleStatus && (
            <span
              className={saleStatus.type === 'ok' ? 'text-aqua-300' : 'text-rose-400'}
            >
              {saleStatus.text}
            </span>
          )}
        </div>
      </div>

      <div className="neon-border rounded-2xl bg-ink-900/80 p-6">
        <h3 className="font-display text-lg font-semibold text-white">Visitas por día</h3>
        <p className="mt-1 text-sm text-zinc-400">Últimos 14 días.</p>
        <div className="mt-5">
          <BarsChart data={dailyData} color="#22d3ee" />
          <div className="mt-2 flex justify-between text-[10px] text-zinc-500">
            <span>{dailyData[0]?.label}</span>
            <span>Hoy</span>
          </div>
        </div>
      </div>

      <div className="neon-border rounded-2xl bg-ink-900/80 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">
              Rendimiento de la web
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              Visitas y clics en Pedir por período.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {(
              [
                { key: 'day', label: 'Día' },
                { key: 'month', label: 'Mes' },
                { key: 'year', label: 'Año' },
              ] as const
            ).map((p) => (
              <button
                key={p.key}
                onClick={() => setPeriod(p.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  period === p.key
                    ? 'bg-aqua-400 text-ink-950'
                    : 'border border-white/15 text-zinc-300 hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-5">
          <TrendChart data={trendData} />
          <div className="mt-3">
            <TrendLegend />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="neon-border rounded-2xl bg-ink-900/80 p-6">
          <h3 className="font-display text-lg font-semibold text-white">
            Productos más mirados
          </h3>
          <p className="mt-1 text-sm text-zinc-400">
            Lo que más ven los clientes en la tienda.
          </p>
          <div className="mt-5">
            <RankBars items={topViews} color="#22d3ee" />
          </div>
        </div>

        <div className="neon-border rounded-2xl bg-ink-900/80 p-6">
          <h3 className="font-display text-lg font-semibold text-white">
            Productos con más clics en Pedir
          </h3>
          <p className="mt-1 text-sm text-zinc-400">
            Se cuenta cada clic en el botón “Pedir”. No equivale a una venta confirmada.
          </p>
          <div className="mt-5">
            <RankBars items={topOrders} color="#fb923c" />
          </div>
        </div>
      </div>
    </div>
  )
}

function ImageInput({
  value,
  onChange,
  onReset,
  onResetAvailable,
}: {
  value: string
  onChange: (dataUri: string) => void
  onReset: () => void
  onResetAvailable: boolean
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  return (
    <div className="flex items-center gap-4">
      <ResolvedImage
        src={value}
        alt="Producto"
        className="h-16 w-16 shrink-0 rounded-lg border border-white/10 bg-ink-950/60 object-contain"
      />
      <div className="flex flex-col gap-2">
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-aqua-400/60 hover:text-white">
            <Upload size={14} />
            {busy ? 'Cargando…' : 'Subir imagen'}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0]
                if (!file) return
                setBusy(true)
                setError(null)
                try {
                  if (isImageRef(value)) void deleteStoredImage(value)
                  onChange(await uploadImage(file))
                } catch (err) {
                  console.error('Error subiendo imagen:', err)
                  setError(friendlyUploadError(err))
                } finally {
                  setBusy(false)
                  e.target.value = ''
                }
              }}
            />
          </label>
          {onResetAvailable && (
            <button
              onClick={onReset}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-zinc-400 transition-colors hover:border-rose-400/60 hover:text-rose-300"
            >
              <RotateCcw size={14} />
              Restablecer
            </button>
          )}
        </div>
        {error && (
          <p className="max-w-xs text-xs font-medium text-rose-300">
            <AlertTriangle size={13} className="mr-1 inline" />
            {error}
          </p>
        )}
      </div>
    </div>
  )
}

function MultiImageInput({
  images,
  onChange,
}: {
  images: string[]
  onChange: (images: string[]) => void
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const remove = (index: number) => {
    const target = images[index]
    if (isImageRef(target)) void deleteStoredImage(target)
    onChange(images.filter((_, i) => i !== index))
  }

  const makeMain = (index: number) => {
    if (index === 0) return
    const next = [...images]
    const [target] = next.splice(index, 1)
    onChange([target, ...next])
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        {images.map((src, i) => (
          <div
            key={`${src}-${i}`}
            className="group relative h-20 w-20 overflow-hidden rounded-lg border border-white/10 bg-ink-950/60"
          >
            <ResolvedImage src={src} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
              {i !== 0 && (
                <button
                  onClick={() => makeMain(i)}
                  aria-label="Marcar como principal"
                  title="Marcar como principal"
                  className="rounded-md bg-aqua-500/90 p-1.5 text-ink-950"
                >
                  <Star size={13} />
                </button>
              )}
              <button
                onClick={() => remove(i)}
                aria-label="Quitar imagen"
                title="Quitar imagen"
                className="rounded-md bg-rose-500/90 p-1.5 text-white"
              >
                <X size={13} />
              </button>
            </div>
            {i === 0 && (
              <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-r from-aqua-400 to-aqua-600 py-0.5 text-center text-[9px] font-bold uppercase text-ink-950">
                Principal
              </span>
            )}
          </div>
        ))}
        <label className="inline-flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-white/20 text-zinc-400 transition-colors hover:border-aqua-400/60 hover:text-white">
          {busy ? (
            <span className="text-[11px]">Subiendo…</span>
          ) : (
            <>
              <ImagePlus size={18} />
              <span className="text-[10px] font-semibold">Agregar</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={async (e) => {
              const files = Array.from(e.target.files ?? [])
              if (files.length === 0) return
              setBusy(true)
              setError(null)
              let list = images
              try {
                for (const file of files) {
                  list = [...list, await uploadImage(file)]
                  onChange(list)
                }
              } catch (err) {
                console.error('Error subiendo imagen:', err)
                setError(friendlyUploadError(err))
              } finally {
                setBusy(false)
                e.target.value = ''
              }
            }}
          />
        </label>
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-rose-300">
          <AlertTriangle size={13} className="shrink-0" />
          {error}
        </p>
      )}
      <p className="text-[11px] text-zinc-500">
        Sube varias imágenes. La primera (izquierda) es la principal; en la tienda se
        deslizan automáticamente. Pasa el cursor sobre una miniatura para marcarla como
        principal o quitarla.
      </p>
    </div>
  )
}

function ProductsTab() {
  const { config, updateProduct, addProduct, removeProduct, categoryName, persist } = useConfig()
  const [saveState, setSaveState] = useState<{
    id: string
    state: 'saving' | 'ok' | 'error'
  } | null>(null)
  const [confirmingId, setConfirmingId] = useState<string | null>(null)

  const save = async (id: string) => {
    setSaveState({ id, state: 'saving' })
    const ok = await persist()
    setSaveState({ id, state: ok ? 'ok' : 'error' })
    if (ok) {
      setTimeout(() => setSaveState((s) => (s?.id === id ? null : s)), 1500)
    }
  }

  const confirmDelete = (id: string) => {
    removeProduct(id)
    setConfirmingId(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">
            Gestionar productos
          </h3>
          <p className="text-sm text-zinc-400">
            Cambia precios, nombres, descripciones e imágenes de la tienda.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {saveState && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                saveState.state === 'ok'
                  ? 'bg-aqua-500/15 text-aqua-300'
                  : saveState.state === 'error'
                    ? 'bg-rose-500/15 text-rose-300'
                    : 'bg-white/10 text-zinc-300'
              }`}
            >
              {saveState.state === 'ok' ? (
                <>
                  <Save size={13} /> Guardado
                </>
              ) : saveState.state === 'error' ? (
                <>
                  <AlertTriangle size={13} /> Error al guardar
                </>
              ) : (
                'Guardando…'
              )}
            </span>
          )}
          <button
            onClick={() => addProduct()}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-5 py-2.5 text-sm font-semibold text-ink-950"
          >
            <Plus size={16} />
            Agregar producto
          </button>
        </div>
      </div>

      {config.products.map((product) => (
        <div
          key={product.id}
          className="neon-border rounded-2xl bg-ink-900/80 p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <ResolvedImage
                src={product.image}
                alt={product.name}
                className="h-12 w-12 rounded-lg border border-white/10 bg-ink-950/60 object-contain"
              />
              <div>
                <div className="font-display text-base font-semibold text-white">
                  {product.name}
                </div>
                <div className="text-xs text-zinc-500">
                  {categoryName(product.category)} · ${product.price}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-zinc-500 tabular-nums">
                {(config.productViews[product.id] ?? 0)} vistas
              </span>
              {confirmingId === product.id ? (
                <span className="inline-flex items-center gap-2">
                  <span className="text-xs font-medium text-amber-300">
                    ¿Eliminar?
                  </span>
                  <button
                    onClick={() => confirmDelete(product.id)}
                    className="rounded-lg bg-rose-500 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Sí, eliminar
                  </button>
                  <button
                    onClick={() => setConfirmingId(null)}
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-zinc-300"
                  >
                    Cancelar
                  </button>
                </span>
              ) : (
                <button
                  onClick={() => setConfirmingId(product.id)}
                  aria-label={`Eliminar ${product.name}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-rose-300 transition-colors hover:border-rose-400/60"
                >
                  <Trash2 size={14} />
                  Eliminar
                </button>
              )}
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Nombre">
              <input
                className={inputClass}
                value={product.name}
                onChange={(e) => updateProduct(product.id, { name: e.target.value })}
              />
            </Field>
            <Field label="Precio (USD)">
              <input
                type="number"
                min="0"
                step="0.01"
                className={inputClass}
                value={product.price}
                onChange={(e) =>
                  updateProduct(product.id, { price: Number(e.target.value) || 0 })
                }
              />
            </Field>
            <Field label="Categoría">
              <select
                className={inputClass}
                value={product.category}
                onChange={(e) =>
                  updateProduct(product.id, { category: e.target.value })
                }
              >
                {config.categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.emoji} {c.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Etiqueta">
              <select
                className={inputClass}
                value={product.tag ?? ''}
                onChange={(e) =>
                  updateProduct(product.id, {
                    tag: (e.target.value || undefined) as Product['tag'],
                  })
                }
              >
                <option value="">Sin etiqueta</option>
                <option value="Nuevo">Nuevo</option>
                <option value="Popular">Popular</option>
                <option value="Oferta">Oferta</option>
              </select>
            </Field>
            <div className="sm:col-span-2 lg:col-span-1">
              <Field label="Imágenes (carrusel)">
                <MultiImageInput
                  images={[product.image, ...(product.images ?? [])]}
                  onChange={(all) => {
                    updateProduct(product.id, {
                      image:
                        all[0] ??
                        `data:image/svg+xml;utf8,${encodeURIComponent(
                          `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><rect width='400' height='400' fill='#101a2f'/><text x='200' y='250' font-size='170' text-anchor='middle'>${product.emoji}</text></svg>`
                        )}`,
                      images: all.slice(1),
                    })
                  }}
                />
              </Field>
            </div>
          </div>

          <div className="mt-4">
            <Field label="Descripción">
              <textarea
                rows={2}
                className={inputClass}
                value={product.description}
                onChange={(e) =>
                  updateProduct(product.id, { description: e.target.value })
                }
              />
            </Field>
          </div>

          <div className="mt-4 flex justify-end">
            <button
              onClick={() => save(product.id)}
              disabled={saveState?.id === product.id && saveState.state === 'saving'}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-5 py-2.5 text-sm font-semibold text-ink-950 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {saveState?.id === product.id && saveState.state === 'error'
                ? 'Reintentar guardar'
                : 'Guardar cambios'}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

function SocialTab() {
  const { config, updateConfig } = useConfig()

  const set = (patch: Partial<typeof config>) => updateConfig(patch)

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-lg font-semibold text-white">
          Redes sociales y contacto
        </h3>
        <p className="text-sm text-zinc-400">
          Estos datos se muestran en toda la página y en los mensajes de WhatsApp.
        </p>
      </div>

      <div className="neon-border grid gap-5 rounded-2xl bg-ink-900/80 p-6 sm:grid-cols-2">
        <Field label="Nombre de la marca">
          <input
            className={inputClass}
            value={config.brandName}
            onChange={(e) => set({ brandName: e.target.value })}
          />
        </Field>
        <Field label="Nombre de la tienda">
          <input
            className={inputClass}
            value={config.storeName}
            onChange={(e) => set({ storeName: e.target.value })}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Lema de la tienda (título)">
            <input
              className={inputClass}
              value={config.storeTagline}
              onChange={(e) => set({ storeTagline: e.target.value })}
            />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Descripción de la tienda">
            <textarea
              rows={2}
              className={inputClass}
              value={config.storeSubtitle}
              onChange={(e) => set({ storeSubtitle: e.target.value })}
            />
          </Field>
        </div>
        <Field label="Número WhatsApp (ej. 0985136117)">
          <input
            className={inputClass}
            value={config.whatsapp}
            onChange={(e) => set({ whatsapp: e.target.value })}
          />
        </Field>
        <Field label="WhatsApp internacional (ej. +593985136117)">
          <input
            className={inputClass}
            value={config.whatsappIntl}
            onChange={(e) => set({ whatsappIntl: e.target.value })}
          />
        </Field>
        <Field label="Correo electrónico">
          <input
            className={inputClass}
            value={config.email}
            onChange={(e) => set({ email: e.target.value })}
          />
        </Field>
        <Field label="Ubicación">
          <input
            className={inputClass}
            value={config.location}
            onChange={(e) => set({ location: e.target.value })}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Mensaje inicial de WhatsApp (lo que escribe el cliente)">
            <textarea
              rows={2}
              className={inputClass}
              value={config.whatsappMessage}
              onChange={(e) => set({ whatsappMessage: e.target.value })}
            />
          </Field>
        </div>
      </div>

      <div className="neon-border grid gap-5 rounded-2xl bg-ink-900/80 p-6 sm:grid-cols-2">
        <Field label="TikTok (URL completa)">
          <input
            className={inputClass}
            value={config.tiktok}
            onChange={(e) => set({ tiktok: e.target.value })}
          />
        </Field>
        <Field label="Instagram (URL completa)">
          <input
            className={inputClass}
            value={config.instagram}
            onChange={(e) => set({ instagram: e.target.value })}
          />
        </Field>
      </div>

      <div className="neon-border rounded-2xl bg-ink-900/80 p-6">
        <Field label="Logo de la marca (aparece en el menú y pie de página)">
          <div className="mt-1">
            <ImageInput
              value={config.logoImage || PROFILE.logo}
              onChange={(dataUri) => set({ logoImage: dataUri })}
              onReset={() => {
                if (isImageRef(config.logoImage)) void deleteStoredImage(config.logoImage)
                set({ logoImage: PROFILE.logo })
              }}
              onResetAvailable={config.logoImage !== PROFILE.logo}
            />
          </div>
        </Field>
      </div>
    </div>
  )
}

function SecurityTab() {
  const { config, updateConfig } = useConfig()
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [status, setStatus] = useState<'idle' | 'ok' | 'error'>('idle')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (current !== config.adminPassword) {
      setStatus('error')
      return
    }
    if (next.length < 4) {
      setStatus('error')
      return
    }
    updateConfig({ adminPassword: next })
    setCurrent('')
    setNext('')
    setStatus('ok')
  }

  return (
    <div className="neon-border max-w-md rounded-2xl bg-ink-900/80 p-6">
      <h3 className="font-display text-lg font-semibold text-white">Cambiar contraseña</h3>
      <p className="mt-1 text-sm text-zinc-400">
        Usa mínimo 4 caracteres. La contraseña se guarda solo en este navegador; si la olvidas,
        puedes restablecerla desde la pantalla de acceso con “¿Olvidaste tu contraseña?”.
      </p>

      <form onSubmit={submit} className="mt-5 space-y-4">
        <Field label="Contraseña actual">
          <input
            type="password"
            className={inputClass}
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
          />
        </Field>
        <Field label="Nueva contraseña">
          <input
            type="password"
            className={inputClass}
            value={next}
            onChange={(e) => setNext(e.target.value)}
          />
        </Field>

        {status === 'ok' && (
          <p className="text-sm font-medium text-aqua-300">
            Contraseña actualizada correctamente.
          </p>
        )}
        {status === 'error' && (
          <p className="text-sm font-medium text-rose-400">
            La contraseña actual no es correcta o la nueva es muy corta.
          </p>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-6 py-3 text-sm font-semibold text-ink-950"
        >
          <KeyRound size={16} />
          Actualizar contraseña
        </button>
      </form>
    </div>
  )
}

function CategoriesTab() {
  const { config, updateConfig } = useConfig()
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('')
  const [warnId, setWarnId] = useState<string | null>(null)

  const add = () => {
    const trimmed = name.trim()
    if (!trimmed) return
    const id = trimmed
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
    if (!id || config.categories.some((c) => c.id === id)) return
    updateConfig({
      categories: [...config.categories, { id, name: trimmed, emoji: emoji.trim() || '🏷️' }],
    })
    setName('')
    setEmoji('')
  }

  const update = (id: string, patch: { name?: string; emoji?: string }) => {
    updateConfig({
      categories: config.categories.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    })
  }

  const remove = (id: string) => {
    const used = config.products.filter((p) => p.category === id).length
    if (used > 0 || config.categories.length <= 1) {
      setWarnId(id)
      return
    }
    updateConfig({ categories: config.categories.filter((c) => c.id !== id) })
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-lg font-semibold text-white">
          Categorías de la tienda
        </h3>
        <p className="text-sm text-zinc-400">
          Crea, renombra o elimina categorías. Los filtros de la tienda se actualizan
          automáticamente.
        </p>
      </div>

      <div className="neon-border rounded-2xl bg-ink-900/80 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Field label="Nombre de la nueva categoría">
              <input
                className={inputClass}
                placeholder="Ej. Accesorios, Ropa, Ofertas…"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Field>
          </div>
          <div className="sm:w-28">
            <Field label="Emoji">
              <input
                className={inputClass}
                placeholder="🧴"
                value={emoji}
                onChange={(e) => setEmoji(e.target.value)}
              />
            </Field>
          </div>
          <button
            onClick={add}
            disabled={!name.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-aqua-400 to-aqua-600 px-5 py-2.5 text-sm font-semibold text-ink-950 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={16} />
            Agregar categoría
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {config.categories.map((c) => {
          const used = config.products.filter((p) => p.category === c.id).length
          const locked = used > 0 || config.categories.length <= 1
          return (
            <div
              key={c.id}
              className="neon-border flex flex-col gap-3 rounded-2xl bg-ink-900/80 p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3 sm:w-64">
                <span className="text-2xl">{c.emoji}</span>
                <input
                  className={inputClass}
                  value={c.name}
                  onChange={(e) => update(c.id, { name: e.target.value })}
                />
              </div>
              <div className="flex flex-1 items-center gap-3">
                <input
                  className={`${inputClass} max-w-24`}
                  value={c.emoji}
                  onChange={(e) => update(c.id, { emoji: e.target.value })}
                />
                <span className="whitespace-nowrap text-xs text-zinc-500">
                  {used} producto{used === 1 ? '' : 's'}
                </span>
              </div>
              <button
                onClick={() => remove(c.id)}
                disabled={locked}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-rose-300 transition-colors hover:border-rose-400/60 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <Trash2 size={14} />
                Eliminar
              </button>
              {warnId === c.id && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                  <AlertTriangle size={13} />
                  {used > 0
                    ? `Mueve primero sus ${used} productos a otra categoría.`
                    : 'Debe quedar al menos una categoría.'}
                </span>
              )}
            </div>
          )
        })}
      </div>

      <p className="rounded-xl border border-white/10 bg-ink-950/60 p-4 text-xs leading-relaxed text-zinc-500">
        Las categorías y productos se guardan en este navegador (localStorage). Al ser un
        sitio estático sin servidor, no se sincronizan entre dispositivos.
      </p>
    </div>
  )
}

type Tab = 'dashboard' | 'productos' | 'categorias' | 'redes' | 'seguridad'

const tabs: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { key: 'productos', label: 'Productos', icon: ShoppingBag },
  { key: 'categorias', label: 'Categorías', icon: Tags },
  { key: 'redes', label: 'Redes y Contacto', icon: Share2 },
  { key: 'seguridad', label: 'Seguridad', icon: Lock },
]

function SyncBadge() {
  const { syncStatus } = useConfig()
  if (syncStatus === 'pending') return null
  const ok = syncStatus === 'ok'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        ok ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'
      }`}
    >
      {ok ? <Cloud size={13} /> : <CloudOff size={13} />}
      {ok ? 'Sincronizado en la nube' : 'Sin conexión a la nube'}
    </span>
  )
}

export default function Admin() {
  const { config, storageFull } = useConfig()
  const [tab, setTab] = useState<Tab>('dashboard')

  if (sessionStorage.getItem('modogym_admin_auth') !== '1') {
    return <AdminLogin />
  }

  return (
    <div className="min-h-screen min-h-[100svh] bg-grid">
      <header className="sticky top-0 z-40 border-b border-aqua-500/20 bg-ink-950/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-aqua-400 to-aqua-600 text-ink-950">
              <LayoutDashboard size={20} />
            </span>
            <div>
              <div className="flex items-center gap-2 font-display text-base font-bold text-white">
                Panel de Administración
                <SyncBadge />
              </div>
              <div className="text-xs text-zinc-400">
                {config.visits} visitas registradas
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-zinc-200 transition-colors hover:border-aqua-400/60 hover:text-white"
            >
              <ArrowLeft size={15} />
              Ver página
            </a>
            <button
              onClick={() => {
                sessionStorage.removeItem('modogym_admin_auth')
                window.location.reload()
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-rose-300 transition-colors hover:border-rose-400/60"
            >
              <Lock size={15} />
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8">
        {storageFull && (
          <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-200">
            <AlertTriangle size={18} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">No se pudieron guardar los últimos cambios.</p>
              <p className="mt-1 text-amber-200/80">
                El almacenamiento del navegador está lleno. Usa imágenes más pequeñas, elimina
                productos que ya no necesites y vuelve a intentar.
              </p>
            </div>
          </div>
        )}

        <div className="mb-8 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const Icon = t.icon
            const active = tab === t.key
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-aqua-400 to-aqua-600 text-ink-950 shadow-[0_0_18px_rgba(34,211,238,0.3)]'
                    : 'border border-white/15 text-zinc-300 hover:border-aqua-400/50 hover:text-white'
                }`}
              >
                <Icon size={16} />
                {t.label}
              </button>
            )
          })}
        </div>

        {tab === 'dashboard' && <DashboardTab />}
        {tab === 'productos' && <ProductsTab />}
        {tab === 'categorias' && <CategoriesTab />}
        {tab === 'redes' && <SocialTab />}
        {tab === 'seguridad' && <SecurityTab />}
      </div>
    </div>
  )
}