import { useEffect, useState } from 'react'
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area,
  XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell,
  BarChart, Bar
} from 'recharts'
import { getAccount, getHistory } from '../api/api.js'
import './Overview.css'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Solid hex colors for recharts (CSS vars don't work in SVG attributes)
const C = {
  income:   '#22c55e',
  expense:  '#ef4444',
  transfer: '#f59e0b',
  purple:   '#7c3aed',
  cyan:     '#06b6d4',
  grid:     '#e2e8f0',
  axis:     '#94a3b8',
}

const TYPE_COLOR = {
  CREDIT:             C.income,
  DEBIT:              C.expense,
  'TRANSFER SENT':    C.transfer,
  'TRANSFER RECEIVED': C.cyan,
}

// ── Process all transactions ──────────────────────────────────────────────
function processHistory(txs, userId, currentBalance) {
  const now     = new Date()
  const weekAgo = new Date(now - 7 * 86400000)
  const uid     = Number(userId)

  let totalIn = 0, totalOut = 0
  const byType  = {}
  const dailyFlow = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekAgo.getTime() + i * 86400000)
    return { day: DAYS[d.getDay()], income: 0, expense: 0 }
  })

  for (const tx of txs) {
    const amt        = Number(tx.amount)
    const isSender   = Number(tx.fromUserId) === uid
    const isReceiver = Number(tx.toUserId)   === uid

    // ── Totals (all time) ─────────────────────
    if (tx.type === 'CREDIT')                        totalIn  += amt
    else if (tx.type === 'DEBIT')                    totalOut += amt
    else if (tx.type === 'TRANSFER' && isSender)     totalOut += amt
    else if (tx.type === 'TRANSFER' && isReceiver)   totalIn  += amt

    // ── Pie breakdown ─────────────────────────
    let label = tx.type
    if (tx.type === 'TRANSFER') label = isSender ? 'TRANSFER SENT' : 'TRANSFER RECEIVED'
    byType[label] = (byType[label] || 0) + amt

    // ── Daily flow (last 7 days only) ─────────
    const txDate = new Date(tx.createdAt)
    if (txDate >= weekAgo) {
      const idx = Math.min(6, Math.floor((txDate - weekAgo) / 86400000))
      if (tx.type === 'CREDIT')                        dailyFlow[idx].income  += amt
      else if (tx.type === 'DEBIT')                    dailyFlow[idx].expense += amt
      else if (tx.type === 'TRANSFER' && isSender)     dailyFlow[idx].expense += amt
      else if (tx.type === 'TRANSFER' && isReceiver)   dailyFlow[idx].income  += amt
    }
  }

  // ── Running balance chart ─────────────────────────────────────────────
  // Step 1: net change WITHIN last 7 days
  let windowNet = 0
  for (const tx of txs) {
    const txDate     = new Date(tx.createdAt)
    if (txDate < weekAgo) continue
    const amt        = Number(tx.amount)
    const isSender   = Number(tx.fromUserId) === uid
    const isReceiver = Number(tx.toUserId)   === uid
    if (tx.type === 'CREDIT')                        windowNet += amt
    else if (tx.type === 'DEBIT')                    windowNet -= amt
    else if (tx.type === 'TRANSFER' && isSender)     windowNet -= amt
    else if (tx.type === 'TRANSFER' && isReceiver)   windowNet += amt
  }
  // Step 2: balance at the START of the 7-day window
  let runBal = currentBalance - windowNet
  const balanceHistory = Array.from({ length: 7 }, (_, i) => {
    const dayStart = new Date(weekAgo.getTime() + i * 86400000)
    const dayEnd   = new Date(weekAgo.getTime() + (i + 1) * 86400000)
    for (const tx of txs) {
      const txDate     = new Date(tx.createdAt)
      if (txDate < dayStart || txDate >= dayEnd) continue
      const amt        = Number(tx.amount)
      const isSender   = Number(tx.fromUserId) === uid
      const isReceiver = Number(tx.toUserId)   === uid
      if (tx.type === 'CREDIT')                        runBal += amt
      else if (tx.type === 'DEBIT')                    runBal -= amt
      else if (tx.type === 'TRANSFER' && isSender)     runBal -= amt
      else if (tx.type === 'TRANSFER' && isReceiver)   runBal += amt
    }
    return { day: DAYS[dayStart.getDay()], balance: Math.round(runBal) }
  })

  const pieData = Object.entries(byType)
    .filter(([, v]) => v > 0)
    .map(([name, value]) => ({ name, value: Math.round(value) }))

  // Opening balance = current - net change from ALL transactions
  const openingBalance = Math.round(currentBalance - (totalIn - totalOut))

  return { totalIn, totalOut, dailyFlow, balanceHistory, pieData, openingBalance, count: txs.length }
}

const fmt   = (n)      => Number(n).toLocaleString('en-LK', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
const fmtLK = (n)      => `${fmt(n)} LKR`

function Tip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="ov-tooltip">
      <p className="ov-tt-label">{label}</p>
      {payload.map(p => (
        <p key={p.dataKey} style={{ color: p.color || p.stroke }}>
          {p.name}: {fmtLK(p.value)}
        </p>
      ))}
    </div>
  )
}

function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  if (h < 21) return 'Good evening'
  return 'Good night'
}

export default function Overview({ userId, userName, onNavigate }) {
  const [account,    setAccount]    = useState(null)
  const [stats,      setStats]      = useState(null)
  const [loading,    setLoading]    = useState(true)
  const [noAccount,  setNoAccount]  = useState(false)
  const [apiError,   setApiError]   = useState('')

  useEffect(() => {
    // Fetch account and history independently so one failure doesn't block the other
    const fetchData = async () => {
      setLoading(true)
      try {
        const accRes = await getAccount(userId)
        const bal    = Number(accRes.data.balance)
        setAccount(accRes.data)

        try {
          const txRes = await getHistory(userId)
          setStats(processHistory(txRes.data, userId, bal))
        } catch {
          // Transaction history failed — show account data with empty stats
          setStats(processHistory([], userId, bal))
        }
      } catch (err) {
        if (err.response?.status === 404) {
          setNoAccount(true)   // user hasn't created a bank account yet
        } else {
          setApiError(
            err.response?.status === 500
              ? 'Account service error. Restart Account-service in IntelliJ.'
              : 'Cannot reach backend. Make sure all services are running on port 8080.'
          )
        }
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [userId])

  if (loading)   return <div className="ov-loading"><span className="ov-spin" />Loading dashboard…</div>

  if (noAccount) return (
    <div className="ov-no-account">
      <span className="ov-na-icon">🏦</span>
      <h3 className="ov-na-title">No bank account linked</h3>
      <p className="ov-na-msg">You don&apos;t have a bank account yet. Use <strong>Open Account</strong> in the sidebar to create one.</p>
    </div>
  )

  if (apiError)  return (
    <div className="ov-loading" style={{ color: 'var(--expense)' }}>
      {apiError}
    </div>
  )

  const balance = account ? Number(account.balance) : 0
  const opening = stats?.openingBalance ?? 0
  const netChange = (stats?.totalIn ?? 0) - (stats?.totalOut ?? 0)

  const today = new Date().toLocaleDateString('en-LK', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="ov-root">

      {/* ── Welcome banner ──────────────────────────── */}
      <div className="ov-welcome">
        <div className="ov-welcome-left">
          <h1 className="ov-welcome-title">{greeting()}, {userName || 'there'} 👋</h1>
          <p className="ov-welcome-date">{today}</p>
        </div>
        <div className="ov-quick-actions">
          <button className="ov-qa ov-qa--transfer" onClick={() => onNavigate?.('transfer')}>&#8644; Transfer</button>
          <button className="ov-qa ov-qa--credit"   onClick={() => onNavigate?.('credit')}>&#8595; Credit</button>
          <button className="ov-qa ov-qa--debit"    onClick={() => onNavigate?.('debit')}>&#8593; Debit</button>
        </div>
      </div>

      {/* ── Stats strip — 4 equal cards ─────────────── */}
      <div className="ov-strip">

        <div className="ov-metric ov-metric--balance">
          <div className="ov-m-icon-wrap ov-m-icon-wrap--bal">&#9670;</div>
          <div className="ov-m-body">
            <span className="ov-m-label">Current Balance</span>
            <span className="ov-m-value">{fmt(balance)} <span className="ov-m-unit">LKR</span></span>
            <span className="ov-m-tag">
              {opening >= 0
                ? `Net: ${netChange >= 0 ? '+' : ''}${fmt(netChange)} LKR`
                : `Net activity: +${fmt(netChange)} LKR`}
            </span>
          </div>
        </div>

        <div className="ov-metric ov-metric--income">
          <div className="ov-m-icon-wrap ov-m-icon-wrap--in">&#8595;</div>
          <div className="ov-m-body">
            <span className="ov-m-label">Total In</span>
            <span className="ov-m-value" style={{ color: C.income }}>{fmt(stats?.totalIn ?? 0)}</span>
            <span className="ov-m-tag">Credits &amp; received</span>
          </div>
        </div>

        <div className="ov-metric ov-metric--expense">
          <div className="ov-m-icon-wrap ov-m-icon-wrap--out">&#8593;</div>
          <div className="ov-m-body">
            <span className="ov-m-label">Total Out</span>
            <span className="ov-m-value" style={{ color: C.expense }}>{fmt(stats?.totalOut ?? 0)}</span>
            <span className="ov-m-tag">Debits &amp; sent</span>
          </div>
        </div>

        <div className="ov-metric ov-metric--count">
          <div className="ov-m-icon-wrap ov-m-icon-wrap--tx">&#8644;</div>
          <div className="ov-m-body">
            <span className="ov-m-label">Transactions</span>
            <span className="ov-m-value" style={{ color: C.purple }}>{stats?.count ?? 0}</span>
            <span className="ov-m-tag">All time records</span>
          </div>
        </div>
      </div>

      {/* ── Charts: wide area + pie side-by-side ────── */}
      <div className="ov-charts">

        <div className="ov-card ov-card--line">
          <div className="ov-card-head">
            <span className="ov-card-title">Balance History</span>
            <span className="ov-card-sub">Running balance — last 7 days</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={stats?.balanceHistory ?? []} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
              <defs>
                <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={C.purple} stopOpacity={0.22} />
                  <stop offset="95%" stopColor={C.purple} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={C.grid} vertical={false} />
              <XAxis dataKey="day" tick={{ fill: C.axis, fontSize: 12, fontFamily: 'Roboto Slab' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.axis, fontSize: 11 }} axisLine={false} tickLine={false}
                     tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(1)}k` : v} />
              <Tooltip content={<Tip />} />
              <Area type="monotone" dataKey="balance" name="Balance"
                    stroke={C.purple} strokeWidth={3}
                    fill="url(#balGrad)" dot={{ r: 5, fill: C.purple, strokeWidth: 2, stroke: '#fff' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="ov-card ov-card--pie">
          <div className="ov-card-head">
            <span className="ov-card-title">By Type</span>
            <span className="ov-card-sub">All time</span>
          </div>
          {stats?.pieData?.length > 0 ? (
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={stats.pieData} cx="50%" cy="50%"
                     innerRadius={46} outerRadius={74}
                     dataKey="value" paddingAngle={4}>
                  {stats.pieData.map((entry) => (
                    <Cell key={entry.name} fill={TYPE_COLOR[entry.name] || C.axis} />
                  ))}
                </Pie>
                <Tooltip formatter={(v, name) => [fmtLK(v), name]}
                         contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 10, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="ov-empty-chart">No data yet</div>
          )}
          <div className="ov-pie-legend">
            {(stats?.pieData ?? []).map(d => (
              <div key={d.name} className="ov-pie-row">
                <span className="ov-pie-dot" style={{ background: TYPE_COLOR[d.name] || C.axis }} />
                <span className="ov-pie-name">{d.name}</span>
                <span className="ov-pie-val">{fmt(d.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Full-width bar chart ─────────────────────── */}
      <div className="ov-card ov-card--bar-full">
        <div className="ov-card-head">
          <span className="ov-card-title">Daily Flow</span>
          <span className="ov-card-sub">Money In vs Money Out — last 7 days</span>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={stats?.dailyFlow ?? []} barSize={14}
                    margin={{ top: 8, right: 16, left: -12, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={C.grid} vertical={false} />
            <XAxis dataKey="day" tick={{ fill: C.axis, fontSize: 12, fontFamily: 'Roboto Slab' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.axis, fontSize: 11 }} axisLine={false} tickLine={false}
                   tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(1)}k` : v} />
            <Tooltip content={<Tip />} />
            <Bar dataKey="income"  name="In"  fill={C.income}  radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" name="Out" fill={C.expense} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="ov-legend">
          <span className="ov-leg-item"><span style={{ background: C.income }} />Money In</span>
          <span className="ov-leg-item"><span style={{ background: C.expense }} />Money Out</span>
        </div>
      </div>

    </div>
  )
}
