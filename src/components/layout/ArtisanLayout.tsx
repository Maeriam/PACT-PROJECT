import { type ReactNode, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Inbox, MessageSquare, Wallet,
  Star, User, Settings, LogOut, Menu, X, Wrench, Bell
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { Avatar, VerifiedBadge } from '../ui'

const navItems = [
  { to: '/artisan', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/artisan/requests', label: 'Requests', icon: Inbox },
  { to: '/artisan/messages', label: 'Messages', icon: MessageSquare },
  { to: '/artisan/wallet', label: 'Wallet', icon: Wallet },
  { to: '/artisan/reviews', label: 'Reviews', icon: Star },
  { to: '/artisan/profile', label: 'Profile', icon: User },
  { to: '/artisan/settings', label: 'Settings', icon: Settings },
]

export default function ArtisanLayout({ children }: { children: ReactNode }) {
  const { user, logout, unreadNotifications, unreadMessages } = useApp()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/') }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-line">
        <div className="bg-primary rounded-lg p-1.5">
          <Wrench size={18} className="text-white" />
        </div>
        <span className="font-display font-bold text-lg text-ink">Pact</span>
      </div>

      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon, exact }) => (
          <NavLink
            key={to}
            to={to}
            end={exact}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-0.5 transition-colors
              ${isActive ? 'bg-primary-light text-primary' : 'text-slate hover:bg-slate-100 hover:text-ink'}`
            }
            onClick={() => setSidebarOpen(false)}
          >
            <Icon size={18} />
            {label}
            {label === 'Requests' && unreadNotifications > 0 && (
              <span className="ml-auto bg-danger text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {unreadNotifications}
              </span>
            )}
            {label === 'Messages' && unreadMessages > 0 && (
              <span className="ml-auto bg-primary text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {unreadMessages}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-line">
        <div className="flex items-center gap-3 mb-2">
          <Avatar src={user?.profileImage} name={`${user?.firstName} ${user?.lastName}`} size="sm" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink truncate">{user?.firstName} {user?.lastName}</p>
            <VerifiedBadge status={user?.verificationStatus ?? 'unverified'} />
          </div>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-slate hover:text-danger transition-colors mt-2">
          <LogOut size={15} /> Sign out
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-page overflow-hidden">
      <aside className="hidden lg:flex w-60 bg-white border-r border-line flex-col flex-shrink-0">
        <SidebarContent />
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-2xl">
            <button onClick={() => setSidebarOpen(false)} className="absolute top-4 right-4 text-slate hover:text-ink">
              <X size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="lg:hidden flex items-center gap-3 px-4 py-3 bg-white border-b border-line">
          <button onClick={() => setSidebarOpen(true)} className="text-slate hover:text-ink">
            <Menu size={22} />
          </button>
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-md p-1"><Wrench size={14} className="text-white" /></div>
            <span className="font-display font-bold text-base text-ink">Pact</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <NavLink to="/artisan/requests" className="relative text-slate hover:text-ink">
              <Bell size={20} />
              {unreadNotifications > 0 && <span className="absolute -top-1 -right-1 bg-danger text-white text-[8px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">{unreadNotifications}</span>}
            </NavLink>
            <Avatar src={user?.profileImage} name={`${user?.firstName} ${user?.lastName}`} size="sm" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>

        <nav className="lg:hidden flex border-t border-line bg-white">
          {[
            { to: '/artisan', icon: LayoutDashboard, label: 'Home', exact: true },
            { to: '/artisan/requests', icon: Inbox, label: 'Requests' },
            { to: '/artisan/messages', icon: MessageSquare, label: 'Messages' },
            { to: '/artisan/wallet', icon: Wallet, label: 'Wallet' },
            { to: '/artisan/profile', icon: User, label: 'Profile' },
          ].map(({ to, icon: Icon, label, exact }) => (
            <NavLink key={to} to={to} end={exact}
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors
                ${isActive ? 'text-primary' : 'text-slate'}`
              }>
              <Icon size={20} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}