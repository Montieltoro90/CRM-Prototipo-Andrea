import { NavLink } from 'react-router-dom'
import { Users, Kanban, TrendingUp } from 'lucide-react'

const nav = [
  { to: '/prospectos', label: 'Prospectos', icon: Users },
  { to: '/pipeline',   label: 'Pipeline',   icon: Kanban },
]

export default function Sidebar() {
  return (
    <aside className="w-56 bg-[#1e3a5f] flex flex-col shrink-0">
      <div className="flex items-center gap-2 px-5 py-5 border-b border-white/10">
        <div className="bg-blue-500 rounded-lg p-1.5">
          <TrendingUp size={18} className="text-white" />
        </div>
        <span className="text-white font-bold text-base leading-tight">CRM<br/><span className="text-blue-300 text-xs font-medium">Prospectos</span></span>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive ? 'bg-blue-600 text-white' : 'text-blue-100 hover:bg-white/10'
              }`
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="px-5 py-4 border-t border-white/10">
        <p className="text-blue-300 text-xs">v0.1.0</p>
      </div>
    </aside>
  )
}
