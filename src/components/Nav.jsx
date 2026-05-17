import { useNavigate, useLocation } from 'react-router-dom'

const links = [
  { path: '/', label: 'Главная' },
  { path: '/community', label: 'Сообщество' },
  { path: '/content', label: 'Допконтент & Интенсивы' },
  { path: '/flows', label: 'История потоков' },
]

export default function Nav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-logo">
          <span>EC</span>Стратегическая сессия · Май 2026
        </div>
        <div className="nav-links">
          {links.map(l => (
            <button
              key={l.path}
              className={`nav-link${location.pathname === l.path ? ' active' : ''}`}
              onClick={() => navigate(l.path)}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
