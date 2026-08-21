import { type ReactNode, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes, forwardRef, useState } from 'react'
import { Star, Eye, EyeOff, CheckCircle, Clock, AlertCircle, XCircle, Loader2 } from 'lucide-react'

// ─── Button ──────────────────────────────────────────────────────────────────

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  className?: string
}

export function Button({ children, variant = 'primary', size = 'md', loading, disabled, fullWidth, onClick, type = 'button', className = '' }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 select-none'
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-dark focus:ring-primary disabled:opacity-50',
    secondary: 'bg-primary-light text-primary hover:bg-blue-100 focus:ring-primary',
    ghost: 'text-slate hover:bg-slate-100 focus:ring-slate-300',
    danger: 'bg-danger text-white hover:bg-red-700 focus:ring-danger',
    outline: 'border border-line text-ink bg-white hover:bg-slate-50 focus:ring-slate-300',
  }
  const sizes = {
    sm: 'text-sm px-3 py-1.5',
    md: 'text-sm px-4 py-2.5',
    lg: 'text-base px-6 py-3',
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {loading && <Loader2 size={16} className="animate-spin" />}
      {children}
    </button>
  )
}

// ─── Input ───────────────────────────────────────────────────────────────────

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  icon?: ReactNode
  rightElement?: ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, icon, rightElement, className = '', type, ...props }, ref) => {
    const [showPwd, setShowPwd] = useState(false)
    const isPassword = type === 'password'
    const inputType = isPassword ? (showPwd ? 'text' : 'password') : type

    return (
      <div className="flex flex-col gap-1.5">
        {label && <label className="text-sm font-medium text-ink">{label}</label>}
        <div className="relative">
          {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate">{icon}</span>}
          <input
            ref={ref}
            type={inputType}
            className={`w-full rounded-lg border text-sm text-ink placeholder:text-slate bg-white px-3.5 py-2.5
              ${icon ? 'pl-10' : ''}
              ${isPassword || rightElement ? 'pr-10' : ''}
              ${error ? 'border-danger focus:ring-danger/30' : 'border-line focus:border-primary focus:ring-primary/20'}
              focus:outline-none focus:ring-2 transition-colors
              disabled:bg-slate-50 disabled:cursor-not-allowed
              ${className}`}
            {...props}
          />
          {isPassword && (
            <button type="button" onClick={() => setShowPwd(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate hover:text-ink transition-colors">
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          )}
          {rightElement && !isPassword && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightElement}</div>
          )}
        </div>
        {error && <p className="text-xs text-danger flex items-center gap-1"><AlertCircle size={12} />{error}</p>}
        {hint && !error && <p className="text-xs text-slate">{hint}</p>}
      </div>
    )
  }
)
Input.displayName = 'Input'

// ─── Textarea ─────────────────────────────────────────────────────────────────

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

export function Textarea({ label, error, className = '', ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-ink">{label}</label>}
      <textarea
        className={`w-full rounded-lg border text-sm text-ink placeholder:text-slate bg-white px-3.5 py-2.5
          ${error ? 'border-danger focus:ring-danger/30' : 'border-line focus:border-primary focus:ring-primary/20'}
          focus:outline-none focus:ring-2 transition-colors resize-none
          disabled:bg-slate-50 disabled:cursor-not-allowed
          ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-danger flex items-center gap-1"><AlertCircle size={12} />{error}</p>}
    </div>
  )
}

// ─── Select ──────────────────────────────────────────────────────────────────

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  placeholder?: string
}

export function Select({ label, error, placeholder, children, className = '', ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-ink">{label}</label>}
      <select
        className={`w-full rounded-lg border text-sm text-ink bg-white px-3.5 py-2.5
          ${error ? 'border-danger focus:ring-danger/30' : 'border-line focus:border-primary focus:ring-primary/20'}
          focus:outline-none focus:ring-2 transition-colors
          disabled:bg-slate-50 disabled:cursor-not-allowed
          ${className}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {children}
      </select>
      {error && <p className="text-xs text-danger flex items-center gap-1"><AlertCircle size={12} />{error}</p>}
    </div>
  )
}

// ─── Badge ───────────────────────────────────────────────────────────────────

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  size?: 'sm' | 'md'
  className?: string
}

export function Badge({ children, variant = 'default', size = 'sm', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-primary-light text-primary',
    success: 'bg-green-50 text-success',
    warning: 'bg-amber-50 text-warning',
    danger: 'bg-red-50 text-danger',
    info: 'bg-sky-50 text-sky-700',
    neutral: 'bg-slate-100 text-slate',
  }
  const sizes = { sm: 'text-xs px-2 py-0.5', md: 'text-sm px-2.5 py-1' }
  return (
    <span className={`inline-flex items-center gap-1 font-medium rounded-full ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  )
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; variant: BadgeProps['variant']; icon: ReactNode }> = {
    pending: { label: 'Pending', variant: 'warning', icon: <Clock size={10} /> },
    negotiating: { label: 'Negotiating', variant: 'info', icon: <Clock size={10} /> },
    accepted: { label: 'Accepted', variant: 'success', icon: <CheckCircle size={10} /> },
    funded: { label: 'Funded', variant: 'info', icon: <CheckCircle size={10} /> },
    in_progress: { label: 'In Progress', variant: 'info', icon: <Loader2 size={10} className="animate-spin" /> },
    submitted: { label: 'Awaiting Review', variant: 'warning', icon: <Clock size={10} /> },
    completed: { label: 'Completed', variant: 'success', icon: <CheckCircle size={10} /> },
    disputed: { label: 'Disputed', variant: 'danger', icon: <AlertCircle size={10} /> },
    cancelled: { label: 'Cancelled', variant: 'danger', icon: <XCircle size={10} /> },
  }
  const s = map[status] ?? { label: status, variant: 'neutral' as BadgeProps['variant'], icon: null }
  return <Badge variant={s.variant}>{s.icon}{s.label}</Badge>
}

export function VerifiedBadge({ status }: { status: string }) {
  if (status === 'verified') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-verified bg-sky-50 px-2 py-0.5 rounded-full">
        <CheckCircle size={11} className="text-verified" /> Verified
      </span>
    )
  }
  if (status === 'pending') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-warning bg-amber-50 px-2 py-0.5 rounded-full">
        <Clock size={11} /> Pending
      </span>
    )
  }
  return null
}

// ─── Rating ──────────────────────────────────────────────────────────────────

export function Rating({ value, count, size = 'sm' }: { value: number; count?: number; size?: 'sm' | 'md' }) {
  const starSize = size === 'sm' ? 12 : 16
  return (
    <span className="inline-flex items-center gap-1">
      <Star size={starSize} className="fill-warning text-warning" />
      <span className={`font-semibold ${size === 'sm' ? 'text-sm' : 'text-base'} text-ink`}>{value.toFixed(1)}</span>
      {count !== undefined && <span className="text-slate text-xs">({count})</span>}
    </span>
  )
}

export function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0)
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <button key={n} type="button"
          onClick={() => onChange(n)}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          className="transition-transform hover:scale-110">
          <Star size={28} className={`${(hover || value) >= n ? 'fill-warning text-warning' : 'fill-none text-slate-300'}`} />
        </button>
      ))}
    </div>
  )
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse bg-slate-200 rounded-md ${className}`} />
}

// ─── Modal ───────────────────────────────────────────────────────────────────

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title?: string; children: ReactNode }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-line">
            <h2 className="font-display font-bold text-lg text-ink">{title}</h2>
            <button onClick={onClose} className="text-slate hover:text-ink transition-colors text-xl leading-none">×</button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}

// ─── Card ────────────────────────────────────────────────────────────────────

export function Card({ children, className = '', onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white border border-line rounded-xl shadow-sm ${onClick ? 'cursor-pointer hover:shadow-md hover:border-primary/30 transition-all duration-200' : ''} ${className}`}
    >
      {children}
    </div>
  )
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (t: string) => void }) {
  return (
    <div className="flex gap-0 border-b border-line overflow-x-auto">
      {tabs.map(tab => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors
            ${active === tab ? 'border-primary text-primary' : 'border-transparent text-slate hover:text-ink'}`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}

// ─── Empty State ─────────────────────────────────────────────────────────────

export function EmptyState({ icon, title, description, action }: {
  icon?: ReactNode; title: string; description?: string; action?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && <div className="text-5xl mb-4 opacity-40">{icon}</div>}
      <p className="font-display font-semibold text-ink text-base mb-1">{title}</p>
      {description && <p className="text-slate text-sm mb-4 max-w-xs">{description}</p>}
      {action}
    </div>
  )
}

// ─── Avatar ──────────────────────────────────────────────────────────────────

export function Avatar({ src, name, size = 'md' }: { src?: string; name: string; size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  const sizes = { sm: 'w-8 h-8 text-xs', md: 'w-10 h-10 text-sm', lg: 'w-14 h-14 text-base', xl: 'w-20 h-20 text-xl' }
  const initials = name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  return src ? (
    <img src={src} alt={name} className={`${sizes[size]} rounded-full object-cover flex-shrink-0 bg-slate-200`} />
  ) : (
    <div className={`${sizes[size]} rounded-full bg-primary-light text-primary font-bold flex items-center justify-center flex-shrink-0`}>
      {initials}
    </div>
  )
}

// ─── Toast ───────────────────────────────────────────────────────────────────

export function Toast({ message, type = 'success' }: { message: string; type?: 'success' | 'error' | 'info' }) {
  const styles = {
    success: 'bg-success text-white',
    error: 'bg-danger text-white',
    info: 'bg-primary text-white',
  }
  return (
    <div className={`fixed bottom-6 right-6 z-[100] px-5 py-3 rounded-xl shadow-xl text-sm font-medium ${styles[type]}`}>
      {message}
    </div>
  )
}