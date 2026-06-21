import { useState } from 'react'
import { createAccount } from '../api/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import './CreateAccount.css'

export default function CreateAccount({ userId, username, hasAccount, onCreated }) {
  const { user } = useAuth()
  const [form,    setForm]    = useState({ userId: userId ?? '', username: username || '', balance: '' })
  const [msg,     setMsg]     = useState('')
  const [err,     setErr]     = useState('')
  const [loading, setLoading] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setMsg(''); setErr('')
    setLoading(true)
    try {
      await createAccount({ userId: Number(form.userId), username: form.username, balance: Number(form.balance), userEmail: user?.email })
      setMsg('Bank account created successfully. A confirmation email has been sent.')
      if (onCreated) onCreated()
    } catch (e) {
      setErr(e.response?.data?.error || e.response?.data || 'Failed to create account')
    } finally {
      setLoading(false)
    }
  }

  // Block if user already has an account
  if (hasAccount) return (
    <div className="ca-wrap">
      <header className="ca-header">
        <h2 className="ca-heading">Open Bank Account</h2>
      </header>
      <div className="ca-card ca-already">
        <span className="ca-already-icon">✅</span>
        <h3 className="ca-already-title">You already have an account</h3>
        <p className="ca-already-msg">Each user can only hold one FDS Bank account. Your account is active and ready to use.</p>
        <p className="ca-already-hint">Go to <strong>Account</strong> in the sidebar to view your account details.</p>
      </div>
    </div>
  )

  return (
    <div className="ca-wrap">
      <header className="ca-header">
        <h2 className="ca-heading">Open Bank Account</h2>
        <p className="ca-sub">Link a bank account to your profile to start transacting.</p>
      </header>

      <div className="ca-card">
        {msg && <div className="ca-success">{msg}</div>}
        {err && <div className="ca-error">{err}</div>}

        <form onSubmit={submit} className="ca-form">
          <div className="ca-row">
            <label className="field">
              <span>User ID</span>
              <input type="number" name="userId" required value={form.userId} onChange={handle} />
            </label>
            <label className="field">
              <span>Display Name</span>
              <input type="text" name="username" required value={form.username} onChange={handle} placeholder="Your name" />
            </label>
          </div>

          <label className="field">
            <span>Opening Balance (LKR)</span>
            <input type="number" name="balance" required min="0" step="0.01" value={form.balance} onChange={handle} placeholder="0.00" />
          </label>

          <button type="submit" className="ca-btn" disabled={loading}>
            {loading ? 'Creating account…' : 'Open Account'}
          </button>
        </form>
      </div>
    </div>
  )
}
