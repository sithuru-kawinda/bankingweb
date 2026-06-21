import FDSLogo from './FDSLogo.jsx'
import './Sidebar.css'

const NAV = [
  { id: 'overview',  icon: '⊞', label: 'Dashboard'    },
  { id: 'account',   icon: '◎', label: 'Account'       },
  { id: 'history',   icon: '≡', label: 'Transactions'  },
  { id: 'transfer',  icon: '⇄', label: 'Fund Transfer' },
  { id: 'debit',     icon: '↑', label: 'Debit'         },
  { id: 'credit',    icon: '↓', label: 'Credit'        },
  { id: 'create',    icon: '+', label: 'Open Account'  },
]

export default function Sidebar({ active, onSelect, user, hasAccount, onLogout }) {
  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() ?? 'SB'

  return (
    <aside className="sb">
      <div className="sb-brand">
        <FDSLogo size={36} />
        <span className="sb-name">FDS Bank</span>
      </div>

      <nav className="sb-nav">
        <p className="sb-section-label">Main Menu</p>
        {NAV.map(item => {
          const disabled = item.id === 'create' && hasAccount
          return (
            <button
              key={item.id}
              className={`sb-item${active === item.id ? ' sb-item--on' : ''}${disabled ? ' sb-item--disabled' : ''}`}
              onClick={() => !disabled && onSelect(item.id)}
              disabled={disabled}
              title={disabled ? 'You already have a bank account' : undefined}
            >
              <span className="sb-icon">{item.icon}</span>
              <span className="sb-label">{item.label}</span>
              {active === item.id && !disabled && <span className="sb-pip" />}
              {disabled && <span className="sb-lock">✓</span>}
            </button>
          )
        })}
      </nav>

      <div className="sb-footer">
        <div className="sb-user">
          <div className="sb-avatar">{initials}</div>
          <div className="sb-user-text">
            <span className="sb-user-name">{user?.name ?? '—'}</span>
            <span className="sb-user-role">{user?.role ?? ''}</span>
          </div>
        </div>
        <button className="sb-logout" onClick={onLogout} title="Sign out">⏻</button>
      </div>
    </aside>
  )
}
