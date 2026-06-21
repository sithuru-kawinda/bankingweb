import { useEffect, useState } from 'react'
import { getHistory } from '../api/api.js'
import './TransactionHistory.css'

const TYPE_CFG = {
  CREDIT:   { label: 'Credit',   icon: '↓', cls: 'credit',   sign: '+' },
  DEBIT:    { label: 'Debit',    icon: '↑', cls: 'debit',    sign: '-' },
  TRANSFER: { label: 'Transfer', icon: '⇄', cls: 'transfer', sign: '→' },
}

function fmtDate(dt) {
  if (!dt) return '—'
  return new Date(dt).toLocaleDateString('en-LK', { day: '2-digit', month: 'short', year: 'numeric' })
}

function fmtTime(dt) {
  if (!dt) return ''
  return new Date(dt).toLocaleTimeString('en-LK', { hour: '2-digit', minute: '2-digit', hour12: true })
}

function fmtAmt(n) {
  return Number(n).toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function TransactionHistory({ userId }) {
  const [rows,    setRows]    = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')

  useEffect(() => {
    getHistory(userId)
      .then(r => setRows(r.data))
      .catch(() => setError('Could not load transactions.'))
      .finally(() => setLoading(false))
  }, [userId])

  return (
    <div className="th-wrap">

      <div className="th-header">
        <div>
          <h2 className="th-heading">Transaction History</h2>
          <p className="th-sub">All your recent transactions</p>
        </div>
        <span className="th-badge-count">{rows.length} records</span>
      </div>

      {loading && (
        <div className="th-state">
          <span className="th-spin" />Loading transactions…
        </div>
      )}

      {error && <div className="th-state th-state--err">{error}</div>}

      {!loading && !error && rows.length === 0 && (
        <div className="th-empty">
          <span className="th-empty-icon">📋</span>
          <p className="th-empty-title">No transactions yet</p>
          <p className="th-empty-hint">Your transactions will appear here after you transfer, debit, or credit.</p>
        </div>
      )}

      {!loading && rows.length > 0 && (
        <div className="th-list">
          {rows.map(tx => {
            const cfg   = TYPE_CFG[tx.type] || { label: tx.type, icon: '?', cls: 'default', sign: '' }
            const isIn  = tx.type === 'CREDIT'
            const isOut = tx.type === 'DEBIT'
            return (
              <div key={tx.id} className={`th-item th-item--${cfg.cls}`}>

                {/* Icon */}
                <div className={`th-icon th-icon--${cfg.cls}`}>{cfg.icon}</div>

                {/* Left: type + description */}
                <div className="th-info">
                  <span className="th-type">{cfg.label}</span>
                  <span className="th-desc">{tx.description || 'No description'}</span>
                </div>

                {/* Centre: from → to */}
                <div className="th-route">
                  {tx.fromUserId && <span className="th-node">#{tx.fromUserId}</span>}
                  {tx.fromUserId && tx.toUserId && <span className="th-arrow">→</span>}
                  {tx.toUserId   && <span className="th-node">#{tx.toUserId}</span>}
                </div>

                {/* Right: amount + date + status */}
                <div className="th-right">
                  <span className={`th-amount ${isIn ? 'th-amount--in' : isOut ? 'th-amount--out' : 'th-amount--tx'}`}>
                    {cfg.sign}{fmtAmt(tx.amount)} LKR
                  </span>
                  <span className="th-date">{fmtDate(tx.createdAt)}</span>
                  <span className="th-time">{fmtTime(tx.createdAt)}</span>
                </div>

                {/* Status pill */}
                <span className={`th-status th-status--${tx.status?.toLowerCase()}`}>
                  {tx.status === 'SUCCESS' ? '✓' : '✗'} {tx.status}
                </span>

              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
