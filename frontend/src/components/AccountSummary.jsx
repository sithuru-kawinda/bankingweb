import { useEffect, useState } from 'react'
import { getAccount } from '../api/api.js'
import './AccountSummary.css'

function fmt(n) {
  return Number(n).toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function AccountSummary({ userId }) {
  const [account, setAccount] = useState(null)
  const [loading, setLoading] = useState(true)
  const [noAcct,  setNoAcct]  = useState(false)

  useEffect(() => {
    getAccount(userId)
      .then(r => setAccount(r.data))
      .catch(e => { if (e.response?.status === 404) setNoAcct(true) })
      .finally(() => setLoading(false))
  }, [userId])

  if (loading) return (
    <div className="as-state"><span className="as-spin" />Loading account…</div>
  )

  if (noAcct) return (
    <div className="as-empty">
      <span className="as-empty-icon">🏦</span>
      <p className="as-empty-title">No account linked</p>
      <p className="as-empty-hint">Use <strong>Open Account</strong> in the sidebar to create your bank account.</p>
    </div>
  )

  if (!account) return null

  const initials = account.username?.slice(0, 2).toUpperCase() ?? 'SB'

  return (
    <div className="as-wrap">

      <div className="as-page-header">
        <div>
          <h2 className="as-heading">Account Summary</h2>
          <p className="as-sub">Your FDS Bank account details</p>
        </div>
      </div>

      {/* Main account card */}
      <div className="as-card">

        {/* Avatar + name row */}
        <div className="as-profile">
          <div className="as-avatar">{initials}</div>
          <div className="as-profile-text">
            <span className="as-profile-name">{account.username}</span>
            <span className="as-active-badge">&#10003; Active</span>
          </div>
        </div>

        <div className="as-divider" />

        {/* Details list */}
        <div className="as-fields">

          <div className="as-field">
            <span className="as-field-icon">👤</span>
            <div className="as-field-body">
              <span className="as-field-label">Account Holder</span>
              <span className="as-field-value">{account.username}</span>
            </div>
          </div>

          <div className="as-field">
            <span className="as-field-icon">🪪</span>
            <div className="as-field-body">
              <span className="as-field-label">User ID</span>
              <span className="as-field-value">#{String(account.userId).padStart(8, '0')}</span>
            </div>
          </div>

          <div className="as-field as-field--balance">
            <span className="as-field-icon">💰</span>
            <div className="as-field-body">
              <span className="as-field-label">Available Balance</span>
              <span className="as-field-balance">{fmt(account.balance)} <span className="as-field-cur">LKR</span></span>
            </div>
          </div>

          <div className="as-field">
            <span className="as-field-icon">🏦</span>
            <div className="as-field-body">
              <span className="as-field-label">Account ID</span>
              <span className="as-field-value">#{account.id}</span>
            </div>
          </div>

          <div className="as-field">
            <span className="as-field-icon">✅</span>
            <div className="as-field-body">
              <span className="as-field-label">Status</span>
              <span className="as-field-status">Active</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
