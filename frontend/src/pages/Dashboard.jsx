import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { getAccount } from '../api/api.js'
import FDSLogo from '../components/FDSLogo.jsx'
import Sidebar            from '../components/Sidebar.jsx'
import Overview           from '../components/Overview.jsx'
import AccountSummary     from '../components/AccountSummary.jsx'
import TransactionHistory from '../components/TransactionHistory.jsx'
import TransferPanel      from '../components/TransferPanel.jsx'
import CreateAccount      from '../components/CreateAccount.jsx'
import './Dashboard.css'

const TITLES = {
  overview: 'Dashboard', account: 'Account Summary',
  history: 'Transactions', transfer: 'Fund Transfer',
  debit: 'Debit', credit: 'Credit', create: 'Open Account',
}

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate         = useNavigate()
  const [view,        setView]       = useState('overview')
  const [refreshKey,  setRefreshKey] = useState(0)
  const [hasAccount,  setHasAccount] = useState(false)
  const [sidebarOpen, setSidebar]    = useState(false)

  useEffect(() => {
    if (!user?.userId) { logout(); navigate('/login') }
  }, [user])

  // Check once on mount if the user already has an account
  useEffect(() => {
    if (!user?.userId) return
    getAccount(user.userId)
      .then(() => setHasAccount(true))
      .catch(() => setHasAccount(false))
  }, [user?.userId, refreshKey])

  if (!user?.userId) return null

  const uid     = user.userId
  const refresh = () => setRefreshKey(k => k + 1)

  const renderView = () => {
    switch (view) {
      case 'overview': return <Overview key={refreshKey} userId={uid} userName={user.name} onNavigate={setView} />
      case 'account':  return <AccountSummary key={refreshKey} userId={uid} />
      case 'history':  return <TransactionHistory key={refreshKey} userId={uid} />
      case 'transfer':
      case 'debit':
      case 'credit':   return <TransferPanel key={`${view}-${refreshKey}`} userId={uid} onSuccess={refresh} initialTab={view} />
      case 'create':   return <CreateAccount userId={uid} username={user.name} hasAccount={hasAccount} onCreated={() => { refresh(); setView('overview') }} />
      default:         return <Overview key={refreshKey} userId={uid} />
    }
  }

  const closeNav = () => setSidebar(false)
  const navAndClose = (id) => { setView(id); closeNav() }

  return (
    <div className={`dash-shell${sidebarOpen ? ' dash-shell--open' : ''}`}>

      {/* Mobile overlay */}
      {sidebarOpen && <div className="dash-overlay" onClick={closeNav} />}

      <Sidebar
        active={view}
        onSelect={navAndClose}
        user={user}
        hasAccount={hasAccount}
        onLogout={() => { logout(); navigate('/login') }}
      />

      <div className="dash-body">
        <header className="dash-bar">
          <div className="dash-bar-left">
            {/* Hamburger — mobile only */}
            <button className="dash-hamburger" onClick={() => setSidebar(o => !o)} aria-label="Menu">
              <span /><span /><span />
            </button>
            <h1 className="dash-title">{TITLES[view]}</h1>
          </div>
          <div className="dash-bar-right">
            <div className="dash-search">
              <span className="dash-search-icon">&#128269;</span>
              <input placeholder="Search…" />
            </div>
            <div className="dash-user-chip">
              <span className="dash-user-av">{user.name?.[0]?.toUpperCase()}</span>
              <span className="dash-user-nm">{user.name}</span>
              <span className="dash-user-rl">{user.role}</span>
            </div>
          </div>
        </header>

        <main className="dash-main">
          {renderView()}
        </main>
      </div>
    </div>
  )
}
