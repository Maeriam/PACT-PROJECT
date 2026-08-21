import { type ReactNode, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Search, FileText, MessageSquare, Wallet,
  Bell, User, Settings, LogOut, Menu, X, Wrench
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { Avatar } from '../ui'

const navItems = [
  { to: '/client', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/client/find', label: 'Find an Artisan', icon: Search },
  { to: '/client/requests', label: 'My Requests', icon: FileText },
  { to: '/client/messages', label: 'Messages', icon: MessageSquare },
  { to: '/client/wallet', label: 'Wallet', icon: Wallet },
  { to: '/client/notifications', label: 'Notifications', icon: Bell },
  { to: '/client/profile', label: 'Profile', icon: User },
  { to: '/client/settings', label: 'Settings', icon: Settings },
]

export default function ClientLayout({ children }: { children: ReactNode }) {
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
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium mb-0.5 transition-colors relative
              ${isActive ? 'bg-primary-light text-primary' : 'text-slate hover:bg-slate-100 hover:text-ink'}`
            }
            onClick={() => setSidebarOpen(false)}
          >
            <Icon size={18} />
            {label}
            {label === 'Notifications' && unreadNotifications > 0 && (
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
        <div className="flex items-center gap-3 mb-3">
          <Avatar src={user?.profileImage} name={`${user?.firstName} ${user?.lastName}`} size="sm" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink truncate">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-slate truncate">{user?.email}</p>
          </div>
        </div>
        <button onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-slate hover:text-danger transition-colors w-full">
          <LogOut size={15} /> Sign out
        </button>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-page overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-60 bg-white border-r border-line flex-col flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-2xl">
            <button onClick={() => setSidebarOpen(false)}
              className="absolute top-4 right-4 text-slate hover:text-ink">
              <X size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile header */}
        <header className="lg:hidden flex items-center gap-3 px-4 py-3 bg-white border-b border-line">
          <button onClick={() => setSidebarOpen(true)} className="text-slate hover:text-ink">
            <Menu size={22} />
          </button>
          <div className="flex items-center gap-2">
            <div className="bg-primary rounded-md p-1"><Wrench size={14} className="text-white" /></div>
            <span className="font-display font-bold text-base text-ink">Pact</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <NavLink to="/client/notifications" className="relative text-slate hover:text-ink">
              <Bell size={20} />
              {unreadNotifications > 0 && <span className="absolute -top-1 -right-1 bg-danger text-white text-[8px] font-bold rounded-full w-3.5 h-3.5 flex items-center justify-center">{unreadNotifications}</span>}
            </NavLink>
            <NavLink to="/client/profile">
              <Avatar src={user?.profileImage} name={`${user?.firstName} ${user?.lastName}`} size="sm" />
            </NavLink>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden flex border-t border-line bg-white">
          {[
            { to: '/client', icon: LayoutDashboard, label: 'Home', exact: true },
            { to: '/client/find', icon: Search, label: 'Find' },
            { to: '/client/requests', icon: FileText, label: 'Requests' },
            { to: '/client/messages', icon: MessageSquare, label: 'Messages' },
            { to: '/client/profile', icon: User, label: 'Profile' },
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