import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import AppShell from '../components/AppShell.jsx'
import HomePage from '../pages/HomePage.jsx'
import LessonDetailPage from '../pages/LessonDetailPage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import SharedStatePage from '../pages/SharedStatePage.jsx'
import StateDemoPage from '../pages/StateDemoPage.jsx'

function AppRouter() {
  const location = useLocation()

  return (
    // AnimatePresence 可以让“旧页面离场、新页面进场”这件事变得顺滑。
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="/state-demo" element={<StateDemoPage />} />
          <Route path="/shared-state" element={<SharedStatePage />} />
          <Route path="/lessons/:lessonId" element={<LessonDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}

export default AppRouter
