import { useState } from 'react'
import { transfer, debit, credit } from '../api/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import './TransferPanel.css'

const TABS = [
  { id: 'transfer', label: 'Fund Transfer' },
  { id: 'debit',    label: 'Debit'         },
  { id: 'credit',   label: 'Credit'        },
]

export default function TransferPanel({ userId, onSuccess, initialTab = 'transfer' }) {
  const { user } = useAuth()
  const [tab,     setTab]     = useState(['transfer','debit','credit'].includes(initialTab) ? initialTab : 'transfer')
  const [form,    setForm]    = useState({ fromUserId: userId ?? '', toUserId: '', amount: '', description: '' })
  const [msg,     setMsg]     = useState('')
  const [err,     setErr]     = useState('')
  const [loading, setLoading] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const reset = () => {
    setForm({ fromUserId: userId, toUserId: '', amount: '', description: '' })
    setMsg(''); setErr('')
  }

  const onTabChange = (t) => { setTab(t); reset() }

  const submit = async (e) => {
    e.preventDefault()
    setMsg(''); setErr('')
    setLoading(true)
    try {
      let res
      if (tab === 'transfer') {
        res = await transfer({ fromUserId: Number(form.fromUserId), toUserId: Number(form.toUserId), amount: Number(form.amount), description: form.description, userEmail: user?.email })
      } else if (tab === 'debit') {
        res = await debit({ userId: Number(form.fromUserId), amount: Number(form.amount), description: form.description, userEmail: user?.email })
      } else {
        res = await credit({ userId: Number(form.fromUserId), amount: Number(form.amount), description: form.description, userEmail: user?.email })
      }
      setMsg(res.data)
      if (onSuccess) onSuccess()
    } catch (e) {
      setErr(e.response?.data?.error || e.response?.data || 'Transaction failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="tp-wrap">
      <div className="tp-tabs">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`tp-tab${tab === t.id ? ' tp-tab--active' : ''}`}
            onClick={() => onTabChange(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="tp-body">
        {msg && <div className="tp-success">{msg}</div>}
        {err && <div className="tp-error">{err}</div>}

        <form onSubmit={submit} className="tp-form">
          {tab === 'transfer' && (
            <div className="tp-row">
              <label className="field">
                <span>From User ID</span>
                <input type="number" name="fromUserId" required value={form.fromUserId} onChange={handle} />
              </label>
              <label className="field">
                <span>To User ID</span>
                <input type="number" name="toUserId" required value={form.toUserId} onChange={handle} placeholder="Recipient's user ID" />
              </label>
            </div>
          )}

          {(tab === 'debit' || tab === 'credit') && (
            <label className="field">
              <span>User ID</span>
              <input type="number" name="fromUserId" required value={form.fromUserId} onChange={handle} />
            </label>
          )}

          <label className="field">
            <span>Amount (LKR)</span>
            <input type="number" name="amount" required min="1" step="0.01" value={form.amount} onChange={handle} placeholder="0.00" />
          </label>

          <label className="field">
            <span>Description <em>(optional)</em></span>
            <input type="text" name="description" value={form.description} onChange={handle} placeholder="What's this for?" />
          </label>

          <div className="tp-actions">
            <button type="button" className="tp-btn-cancel" onClick={reset}>Clear</button>
            <button type="submit" className="tp-btn-submit" disabled={loading}>
              {loading ? 'Processing…' : tab === 'transfer' ? 'Send Money' : tab === 'debit' ? 'Debit Account' : 'Credit Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
