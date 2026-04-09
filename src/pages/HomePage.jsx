import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import OrbitIllustration from '../components/OrbitIllustration.jsx'
import SectionReveal from '../components/SectionReveal.jsx'
import { useAppState } from '../context/useAppState.js'
import { lessons } from '../data/lessons.js'

function HomePage() {
  const navigate = useNavigate()
  const { state } = useAppState()
  const completionRate = Math.round(
    (state.completedLessons / lessons.length) * 100,
  )

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <section className="hero-grid">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.04 }}
          >
            中文教学版 React 工程
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.1 }}
          >
            把 React 初学者最容易迷路的地方，做成一套能边看边跑的练习场。
          </motion.h1>

          <motion.p
            className="hero-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.18 }}
          >
            这个项目会用中文注释带你认识组件、路由、共享状态和动效反馈。你不需要先懂
            React，只要跟着页面一步步点、一步步看，就能建立起整体感觉。
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26 }}
          >
            <motion.button
              type="button"
              className="primary-button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/state-demo')}
            >
              从本地状态开始
            </motion.button>

            <Link className="ghost-button" to="/lessons/routing-basics">
              直接看第一节路由课
            </Link>
          </motion.div>

          <motion.ul
            className="hero-points"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34 }}
          >
            <li>教学重点 1：认识 React 组件是如何拼出页面的。</li>
            <li>教学重点 2：理解 URL、路由和页面切换之间的关系。</li>
            <li>教学重点 3：区分页面自己的状态和多个页面共享的状态。</li>
          </motion.ul>
        </div>

        <OrbitIllustration />
      </section>

      <SectionReveal className="overview-strip">
        <div className="overview-item">
          <span className="overview-label">学习完成度</span>
          <strong>{completionRate}%</strong>
          <p>共享状态来自 Context + useReducer。</p>
        </div>
        <div className="overview-item">
          <span className="overview-label">当前学习主题</span>
          <strong>{state.currentTrack}</strong>
          <p>它会在多个页面里同步显示。</p>
        </div>
        <div className="overview-item">
          <span className="overview-label">连续学习</span>
          <strong>{state.streakDays} 天</strong>
          <p>{state.focusMode ? '当前是专注模式' : '当前是标准浏览模式'}</p>
        </div>
      </SectionReveal>

      <SectionReveal className="content-section" delay={0.08}>
        <div className="section-heading">
          <p className="section-kicker">Learning Map</p>
          <h2>这套工程会让你依次看见什么</h2>
          <p>
            页面不只是拿来展示内容，也在帮你对齐 React 的概念边界：哪些属于路由，哪些属于状态，哪些属于表现层。
          </p>
        </div>

        <div className="lesson-list">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              to={`/lessons/${lesson.id}`}
              className="lesson-row"
            >
              <span className="lesson-order">{lesson.order}</span>
              <div className="lesson-copy">
                <h3>{lesson.title}</h3>
                <p>{lesson.summary}</p>
              </div>
              <span className="lesson-cta">打开课程</span>
            </Link>
          ))}
        </div>
      </SectionReveal>

      <SectionReveal className="content-section split-section" delay={0.14}>
        <div>
          <p className="section-kicker">How To Read</p>
          <h2>第一次看这个项目，建议按这个顺序</h2>
          <ol className="reading-steps">
            <li>先在首页看整体概览，知道每个页面负责讲什么。</li>
            <li>再去“本地状态”页，理解 useState 是页面自己的记忆。</li>
            <li>然后去“共享状态”页，体会 Provider 为什么要放在顶层。</li>
            <li>最后打开动态路由课程，看 URL 参数是怎么被页面读取的。</li>
          </ol>
        </div>

        <div className="mini-panel">
          <p className="section-kicker">Quick Win</p>
          <h3>想马上感受到 useNavigate？</h3>
          <p>
            下面这个按钮不会刷新整个页面，但会把你直接带到共享状态示例。这就是
            React Router 里“代码跳转”的典型用法。
          </p>
          <motion.button
            type="button"
            className="secondary-button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/shared-state')}
          >
            跳到共享状态页
          </motion.button>
        </div>
      </SectionReveal>
    </motion.div>
  )
}

export default HomePage
