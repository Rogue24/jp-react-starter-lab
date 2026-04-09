import AppRouter from './router/AppRouter.jsx'

function App() {
  // App 本身尽量保持“薄”，把页面切换逻辑交给路由层处理。
  return <AppRouter />
}

export default App
