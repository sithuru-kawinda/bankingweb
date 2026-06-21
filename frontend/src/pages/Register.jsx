import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authRegister } from '../api/api.js'
import FDSLogo from '../components/FDSLogo.jsx'
import InfoModal from '../components/InfoModal.jsx'
import './Login.css'
import './Register.css'

function Illustration() {
  return (
    <svg viewBox="0 0 580 460" fill="none" xmlns="http://www.w3.org/2000/svg" className="lp-svg">
      <circle cx="290" cy="240" r="210" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5"/>
      <circle cx="290" cy="240" r="160" stroke="rgba(255,255,255,0.04)" strokeWidth="1"/>
      <ellipse cx="290" cy="408" rx="240" ry="20" fill="rgba(0,0,0,0.20)"/>

      {/* Background buildings */}
      <rect x="30"  y="270" width="52" height="138" rx="4" fill="#3730a3"/>
      <rect x="38"  y="282" width="10" height="10" rx="1" fill="rgba(200,190,255,0.35)"/>
      <rect x="54"  y="282" width="10" height="10" rx="1" fill="rgba(200,190,255,0.35)"/>
      <rect x="38"  y="300" width="10" height="10" rx="1" fill="rgba(200,190,255,0.35)"/>
      <rect x="54"  y="300" width="10" height="10" rx="1" fill="rgba(200,190,255,0.25)"/>
      <rect x="92"  y="238" width="62" height="170" rx="4" fill="#3730a3"/>
      <rect x="100" y="250" width="10" height="10" rx="1" fill="rgba(200,190,255,0.35)"/>
      <rect x="116" y="250" width="10" height="10" rx="1" fill="rgba(200,190,255,0.35)"/>
      <rect x="132" y="250" width="10" height="10" rx="1" fill="rgba(200,190,255,0.35)"/>
      <rect x="100" y="268" width="10" height="10" rx="1" fill="rgba(200,190,255,0.30)"/>
      <rect x="116" y="268" width="10" height="10" rx="1" fill="rgba(200,190,255,0.30)"/>

      {/* Main FDS Bank building */}
      <rect x="178" y="178" width="160" height="230" rx="5" fill="#4338ca"/>
      <polygon points="170,178 346,178 258,138" fill="#5b50d6"/>
      <circle cx="258" cy="150" r="12" fill="#7c71e8"/>
      {[194,214,234,254,274,294,314].map((x,i) => (
        <rect key={i} x={x} y="180" width="10" height="222" rx="2" fill="rgba(220,210,255,0.18)"/>
      ))}
      <rect x="196" y="228" width="124" height="30" rx="4" fill="rgba(30,20,100,0.55)"/>
      <text x="258" y="249" textAnchor="middle" fill="rgba(230,220,255,0.95)"
            fontSize="12" fontWeight="800" fontFamily="Roboto Slab,sans-serif">FDS BANK</text>
      <rect x="168" y="400" width="180" height="10" rx="3" fill="#5b50d6"/>
      <rect x="175" y="393" width="166" height="10" rx="3" fill="#6b5fd6"/>
      <rect x="232" y="348" width="50" height="60" rx="4" fill="rgba(30,20,100,0.60)"/>
      <circle cx="278" cy="378" r="4" fill="rgba(220,210,255,0.70)"/>
      {[196,226,282,312].map((x,i) => (
        <rect key={`w1${i}`} x={x} y="200" width="24" height="28" rx="3" fill="rgba(180,230,255,0.22)"/>
      ))}
      {[196,226,282,312].map((x,i) => (
        <rect key={`w2${i}`} x={x} y="248" width="24" height="28" rx="3" fill="rgba(180,230,255,0.18)"/>
      ))}
      {[196,226,282,312].map((x,i) => (
        <rect key={`w3${i}`} x={x} y="296" width="24" height="28" rx="3" fill="rgba(180,230,255,0.15)"/>
      ))}

      {/* Right buildings */}
      <rect x="352" y="255" width="60" height="153" rx="4" fill="#3730a3"/>
      <rect x="360" y="267" width="10" height="10" rx="1" fill="rgba(200,190,255,0.32)"/>
      <rect x="376" y="267" width="10" height="10" rx="1" fill="rgba(200,190,255,0.32)"/>
      <rect x="392" y="267" width="10" height="10" rx="1" fill="rgba(200,190,255,0.32)"/>
      <rect x="360" y="285" width="10" height="10" rx="1" fill="rgba(200,190,255,0.28)"/>
      <rect x="422" y="278" width="50" height="130" rx="4" fill="#3730a3"/>

      {/* Person 1 */}
      <circle cx="152" cy="318" r="20" fill="#f97316"/>
      <ellipse cx="152" cy="302" rx="20" ry="10" fill="#92400e"/>
      <rect x="132" y="340" width="40" height="50" rx="8" fill="#6366f1"/>
      <rect x="112" y="345" width="22" height="12" rx="6" fill="#6366f1"/>
      <rect x="170" y="345" width="22" height="12" rx="6" fill="#6366f1"/>
      <rect x="134" y="386" width="14" height="28" rx="6" fill="#4338ca"/>
      <rect x="154" y="386" width="14" height="28" rx="6" fill="#4338ca"/>
      <circle cx="108" cy="352" r="14" fill="#fbbf24"/>
      <text x="108" y="358" textAnchor="middle" fill="rgba(120,60,0,0.85)"
            fontSize="14" fontWeight="800" fontFamily="Roboto Slab,sans-serif">$</text>

      {/* Person 2 */}
      <circle cx="476" cy="296" r="19" fill="#fdba74"/>
      <ellipse cx="476" cy="281" rx="19" ry="9" fill="#78350f"/>
      <rect x="456" y="317" width="40" height="50" rx="8" fill="#7c3aed"/>
      <rect x="436" y="322" width="22" height="11" rx="5" fill="#7c3aed"/>
      <rect x="494" y="316" width="22" height="11" rx="5" fill="#7c3aed"/>
      <rect x="458" y="363" width="14" height="28" rx="6" fill="#5b21b6"/>
      <rect x="478" y="363" width="14" height="28" rx="6" fill="#5b21b6"/>
      <rect x="494" y="295" width="46" height="34" rx="6" fill="#e0e7ff"/>
      <rect x="498" y="302" width="38" height="4" rx="2" fill="#6366f1"/>
      <rect x="498" y="310" width="30" height="4" rx="2" fill="#a5b4fc"/>
      <rect x="498" y="318" width="38" height="4" rx="2" fill="#22c55e"/>

      {/* Floating credit card */}
      <rect x="370" y="130" width="130" height="80" rx="14" fill="rgba(220,210,255,0.60)"/>
      <rect x="370" y="157" width="130" height="16" fill="rgba(100,80,220,0.35)"/>
      <circle cx="400" cy="147" r="12" fill="#fbbf24"/>
      <circle cx="416" cy="147" r="12" fill="#f97316" fillOpacity="0.75"/>
      <text x="386" y="187" fill="rgba(100,80,200,0.75)"
            fontSize="10" fontFamily="Roboto Slab,sans-serif">**** **** **** 4892</text>
      <text x="380" y="203" fill="rgba(100,80,200,0.65)"
            fontSize="9" fontFamily="Roboto Slab,sans-serif">FDS BANK</text>

      {/* Floating coin */}
      <circle cx="86" cy="140" r="38" fill="rgba(251,191,36,0.35)"/>
      <circle cx="86" cy="140" r="29" fill="rgba(251,191,36,0.30)"/>
      <text x="86" y="150" textAnchor="middle" fill="rgba(255,235,130,0.90)"
            fontSize="26" fontWeight="800" fontFamily="Roboto Slab,sans-serif">$</text>

      {/* Growth chart */}
      <rect x="460" y="310" width="18" height="40" rx="3" fill="rgba(34,197,94,0.55)"/>
      <rect x="482" y="288" width="18" height="62" rx="3" fill="rgba(34,197,94,0.65)"/>
      <rect x="504" y="268" width="18" height="82" rx="3" fill="rgba(34,197,94,0.75)"/>
      <rect x="526" y="282" width="18" height="68" rx="3" fill="rgba(34,197,94,0.60)"/>
      <line x1="456" y1="352" x2="550" y2="352" stroke="rgba(34,197,94,0.40)" strokeWidth="1.5"/>

      {/* Particles */}
      <circle cx="52"  cy="60"  r="8"  fill="rgba(255,255,255,0.10)"/>
      <circle cx="320" cy="72"  r="6"  fill="rgba(255,255,255,0.08)"/>
      <circle cx="530" cy="60"  r="10" fill="rgba(255,255,255,0.08)"/>
      <circle cx="140" cy="42"  r="5"  fill="rgba(251,191,36,0.30)"/>
      <circle cx="440" cy="42"  r="7"  fill="rgba(34,197,94,0.25)"/>
      <polyline points="42,370 100,338 170,310 230,280"
                stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeDasharray="6,5"/>
    </svg>
  )
}

export default function Register() {
  const [form,     setForm]     = useState({ name: '', email: '', password: '', role: 'USER', nic: '' })
  const [error,    setError]    = useState('')
  const [success,  setSuccess]  = useState('')
  const [loading,  setLoading]  = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [modal,    setModal]    = useState(null)
  const navigate = useNavigate()

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await authRegister(form)
      setSuccess('Account created! Check your email, then sign in.')
      setTimeout(() => navigate('/login'), 2500)
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data
      setError(typeof msg === 'string' ? msg : 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="lp-page">

      <nav className="lp-nav">
        <div className="lp-brand">
          <FDSLogo size={40} />
          <span className="lp-brand-name">FDS Bank</span>
        </div>
        <div className="lp-nav-links">
          <a href="#" onClick={e => { e.preventDefault(); setModal('about')    }}>About</a>
          <a href="#" onClick={e => { e.preventDefault(); setModal('services') }}>Services</a>
          <a href="#" onClick={e => { e.preventDefault(); setModal('contact')  }}>Contact</a>
        </div>
        <div className="lp-nav-btns">
          <Link to="/login"    className="lp-btn-outline">Log In</Link>
          <Link to="/register" className="lp-btn-fill">Sign Up</Link>
        </div>
      </nav>

      <div className="lp-body">

        <div className="lp-left">
          <h2 className="lp-tagline">Start Your<br/>Banking Journey</h2>
          <p className="lp-sub">Open your FDS Bank account in minutes. Secure, fast and free.</p>
          <Illustration />
        </div>

        <div className="lp-right">
          <div className="lp-card rg-card">

            <div className="lp-card-head">
              <h1 className="lp-title">Create Account</h1>
              <p className="lp-hint">Join FDS Bank today — it only takes a minute</p>
            </div>

            {error   && <div className="lp-error">{error}</div>}
            {success && <div className="rg-success">{success}</div>}

            <form onSubmit={submit} className="lp-form">

              <div className="rg-row">
                <div className="lp-field">
                  <label className="lp-label">Full Name</label>
                  <div className="lp-input-box">
                    <input type="text" name="name" required
                      value={form.name} onChange={handle}
                      placeholder="Akila Fernando" />
                  </div>
                </div>

                <div className="lp-field">
                  <label className="lp-label">NIC Number <span className="rg-opt">(optional)</span></label>
                  <div className="lp-input-box">
                    <input type="text" name="nic"
                      value={form.nic} onChange={handle}
                      placeholder="990123456V" />
                  </div>
                </div>
              </div>

              <div className="lp-field">
                <label className="lp-label">Email Address</label>
                <div className="lp-input-box">
                  <input type="email" name="email" required
                    value={form.email} onChange={handle}
                    placeholder="you@example.com" />
                  <span className="lp-suffix">@</span>
                </div>
              </div>

              <div className="lp-field">
                <label className="lp-label">Password <span className="rg-opt">(min. 6 characters)</span></label>
                <div className="lp-input-box">
                  <input type={showPass ? 'text' : 'password'} name="password"
                    required minLength={6}
                    value={form.password} onChange={handle}
                    placeholder="Create a strong password" />
                  <button type="button" className="lp-eye"
                          onClick={() => setShowPass(p => !p)}>
                    {showPass ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>

              <button type="submit" className="lp-submit rg-submit" disabled={loading}>
                {loading ? 'Creating account...' : 'Create Account'} <span className="lp-arr">&rarr;</span>
              </button>

            </form>

            <div className="lp-divider" />
            <p className="lp-signup-link">
              Already have an account? <Link to="/login">Sign In</Link>
            </p>
          </div>
        </div>
      </div>

      <footer className="lp-footer">
        <div className="lp-support">
          <div className="lp-support-icon">?</div>
          <div>
            <p className="lp-support-name">FDS Bank Support</p>
            <p className="lp-support-msg">Hey there, how can we help you?</p>
          </div>
        </div>
        <div className="lp-copy">
          <span>&copy;2025 FDS Bank.</span>
          <a href="#">Privacy</a>
          <span>&middot;</span>
          <a href="#">Terms of Service</a>
        </div>
      </footer>

      <InfoModal type={modal} onClose={() => setModal(null)} />
    </div>
  )
}
