import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <section className="not-found">
        <p className="eyebrow">404 / Route Fallback</p>
        <h1 className="page-title">你访问的地址没有匹配到页面</h1>
        <p className="page-text">
          这就是 `path="*"` 的作用：当其他 Route 都没接住当前地址时，它会负责兜底。
        </p>
        <Link className="primary-button" to="/">
          回到首页
        </Link>
      </section>
    </motion.div>
  )
}

export default NotFoundPage
