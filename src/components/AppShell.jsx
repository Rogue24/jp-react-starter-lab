import { motion } from 'framer-motion'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import labMark from '../assets/react-lab-mark.svg'
import { useAppState } from '../context/useAppState.js'
import { lessons } from '../data/lessons.js'

const navItems = [
  { to: '/', label: '首页' },
  { to: '/state-demo', label: '本地状态' },
  { to: '/shared-state', label: '共享状态' },
]

function resolveRouteLabel(pathname) {
  if (pathname === '/') {
    return '首页 / 工程导览'
  }

  if (pathname === '/state-demo') {
    return '页面实验 / useState'
  }

  if (pathname === '/shared-state') {
    return '共享状态 / Context + useReducer'
  }

  if (pathname.startsWith('/lessons/')) {
    return '动态路由 / lessons/:lessonId'
  }

  return '未命名页面'
}

function AppShell() {
  const location = useLocation()
  const { state } = useAppState()
  const completionRate = Math.round(
    (state.completedLessons / lessons.length) * 100,
  )

  return (
    <div className={`app-shell ${state.focusMode ? 'focus-mode' : ''}`}>
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <motion.header
        className="topbar"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="topbar-inner">
          <div className="brand-lockup">
            <img
              src={labMark}
              alt="React 入门实验室标识"
              className="brand-mark"
            />
            <div>
              <p className="brand-kicker">JP Demo / jp-react-starter-lab</p>
              <NavLink to="/" className="brand-title">
                组件、路由、状态与动效的第一站
              </NavLink>
            </div>
          </div>

          <nav className="topbar-nav" aria-label="主导航">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `nav-pill ${isActive ? 'nav-pill-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="topbar-status">
            <span className="status-badge">
              {state.focusMode ? '专注模式已开启' : '标准浏览模式'}
            </span>
            <span className="status-inline">
              已完成 {state.completedLessons}/{lessons.length} · {completionRate}%
            </span>
          </div>
        </div>
      </motion.header>

      <main className="page-frame">
        <motion.div
          className="route-hint"
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <span className="route-hint-label">当前区域</span>
          <strong>{resolveRouteLabel(location.pathname)}</strong>
        </motion.div>

        <Outlet />
      </main>
    </div>
  )
}

export default AppShell
