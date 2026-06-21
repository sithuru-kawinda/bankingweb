import './InfoModal.css'

const CONTENT = {
  about: {
    title: 'About FDS Bank',
    icon: '🏦',
    sections: [
      {
        heading: 'Who We Are',
        text: 'FDS Bank is a modern digital banking institution committed to providing fast, secure, and reliable financial services to individuals and businesses across Sri Lanka.',
      },
      {
        heading: 'Our Mission',
        text: 'To empower every customer with accessible, transparent banking — anytime, anywhere. We believe financial freedom should be simple.',
      },
      {
        heading: 'Our Values',
        items: ['Integrity & Transparency', 'Customer First Approach', 'Innovation in Banking', 'Security & Privacy', 'Community Growth'],
      },
      {
        heading: 'Established',
        text: 'FDS Bank has been serving customers with trusted financial solutions, growing into one of the most reliable digital banks in the region.',
      },
    ],
  },
  services: {
    title: 'Our Services',
    icon: '⚙',
    sections: [
      {
        heading: 'Personal Banking',
        items: ['Savings & Current Accounts', 'Fixed Deposits', 'Personal Loans', 'Credit & Debit Cards'],
      },
      {
        heading: 'Digital Transfers',
        items: ['Instant Fund Transfers', 'NEFT / IMPS / RTGS', 'International Remittance', 'QR Code Payments'],
      },
      {
        heading: 'Investment',
        items: ['Mutual Funds', 'Fixed Income Bonds', 'Recurring Deposits', 'Wealth Management'],
      },
      {
        heading: 'Business Banking',
        items: ['Business Current Accounts', 'Trade Finance', 'Merchant Services', 'Payroll Management'],
      },
    ],
  },
  contact: {
    title: 'Contact Us',
    icon: '📞',
    sections: [
      {
        heading: 'Customer Support',
        items: ['Hotline: +94 11 234 5678', 'WhatsApp: +94 77 123 4567', 'Available: 24 / 7'],
      },
      {
        heading: 'Email',
        items: ['General: info@fdsbank.lk', 'Support: support@fdsbank.lk', 'Complaints: care@fdsbank.lk'],
      },
      {
        heading: 'Head Office',
        items: ['No. 45, Galle Road', 'Colombo 03, Sri Lanka', 'Open: Mon – Fri, 9:00 AM – 5:00 PM'],
      },
      {
        heading: 'Online Banking Help',
        text: 'For technical support with our digital banking platform, email support@fdsbank.lk or call our 24/7 helpline.',
      },
    ],
  },
}

export default function InfoModal({ type, onClose }) {
  if (!type) return null
  const data = CONTENT[type]
  if (!data) return null

  return (
    <div className="im-overlay" onClick={onClose}>
      <div className="im-box" onClick={e => e.stopPropagation()}>

        <div className="im-header">
          <span className="im-icon">{data.icon}</span>
          <h2 className="im-title">{data.title}</h2>
          <button className="im-close" onClick={onClose} aria-label="Close">&times;</button>
        </div>

        <div className="im-body">
          {data.sections.map((sec, i) => (
            <div key={i} className="im-section">
              <h3 className="im-sh">{sec.heading}</h3>
              {sec.text && <p className="im-text">{sec.text}</p>}
              {sec.items && (
                <ul className="im-list">
                  {sec.items.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="im-footer">
          <button className="im-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  )
}
