import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AppStateProvider } from './context/AppStateContext.jsx'
import './styles/global.css'
import './styles/layout.css'
import './styles/pages.css'

// Vite 会把 public/index.html 里的 #root 节点交给 React 接管。
const rootElement = document.getElementById('root')

createRoot(rootElement).render(
  <StrictMode>
    {/* BrowserRouter 负责把浏览器地址栏和 React 页面对应起来。 */}
    <BrowserRouter>
      {/* Provider 放在最外层时，所有页面都能读取共享状态。 */}
      <AppStateProvider>
        <App />
      </AppStateProvider>
    </BrowserRouter>
  </StrictMode>,
)
