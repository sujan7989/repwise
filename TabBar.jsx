const ICONS = {
  today: (
    <>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M8.6 12.3l2.3 2.3 4.5-4.6" />
    </>
  ),
  squad: (
    <>
      <circle cx="9" cy="9.2" r="3.1" />
      <path d="M3.6 19c.5-2.9 2.7-4.6 5.4-4.6s4.9 1.7 5.4 4.6" />
      <path d="M16.2 6.6a2.8 2.8 0 010 5.4" />
      <path d="M17.6 14.6c1.7.6 2.8 2.1 3.1 4.4" />
    </>
  ),
  plan: (
    <>
      <rect x="3.6" y="5.2" width="16.8" height="14.6" rx="3" />
      <path d="M3.6 9.6h16.8M8.4 3.4v3.4M15.6 3.4v3.4" />
    </>
  ),
  you: (
    <>
      <circle cx="12" cy="8.6" r="3.4" />
      <path d="M5 20c.6-3.4 3.4-5.4 7-5.4s6.4 2 7 5.4" />
    </>
  ),
}

const TABS = [
  { id: 'today', label: 'Today' },
  { id: 'squad', label: 'Squad' },
  { id: 'plan', label: 'Plan' },
  { id: 'you', label: 'You' },
]

export default function TabBar({ tab, onChange }) {
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map((t) => (
        <button
          key={t.id}
          type="button"
          className={`tab ${tab === t.id ? 'active' : ''}`}
          onClick={() => onChange(t.id)}
          aria-current={tab === t.id ? 'page' : undefined}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {ICONS[t.id]}
          </svg>
          {t.label}
        </button>
      ))}
    </nav>
  )
}
