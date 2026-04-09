import { motion } from 'framer-motion'
import { Link, useNavigate, useParams } from 'react-router-dom'
import SectionReveal from '../components/SectionReveal.jsx'
import { useAppState } from '../context/useAppState.js'
import { lessons } from '../data/lessons.js'

function LessonDetailPage() {
  const navigate = useNavigate()
  const { lessonId } = useParams()
  const { dispatch } = useAppState()
  const lessonIndex = lessons.findIndex((lesson) => lesson.id === lessonId)
  const lesson = lessonIndex >= 0 ? lessons[lessonIndex] : null
  const nextLesson = lessonIndex >= 0 ? lessons[lessonIndex + 1] : null

  if (!lesson) {
    return (
      <motion.div
        className="page"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -18 }}
      >
        <section className="page-intro">
          <p className="eyebrow">Dynamic Route / useParams</p>
          <h1 className="page-title">这个 lessonId 没有匹配到课程数据</h1>
          <p className="page-text">
            这说明路由路径虽然匹配到了 `/lessons/:lessonId`，但参数值没有在课程数组里找到对应项。
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/">
              回到首页
            </Link>
          </div>
        </section>
      </motion.div>
    )
  }

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <section className="page-intro detail-hero">
        <div>
          <p className="eyebrow">
            Lesson {lesson.order} / useParams 读取到的值：{lessonId}
          </p>
          <h1 className="page-title">{lesson.title}</h1>
          <p className="page-text">{lesson.intro}</p>
        </div>

        <div className="detail-actions">
          <motion.button
            type="button"
            className="ghost-button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(-1)}
          >
            返回上一页
          </motion.button>
          <motion.button
            type="button"
            className="primary-button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => dispatch({ type: 'complete_lesson' })}
          >
            我学完这节了
          </motion.button>
        </div>
      </section>

      <SectionReveal className="content-section">
        <div className="section-heading">
          <p className="section-kicker">Core Ideas</p>
          <h2>这一节真正要抓住的重点</h2>
        </div>

        <div className="bullet-grid">
          {lesson.highlights.map((highlight) => (
            <article key={highlight} className="bullet-panel">
              <p>{highlight}</p>
            </article>
          ))}
        </div>
      </SectionReveal>

      <SectionReveal className="content-section split-section" delay={0.1}>
        <div>
          <p className="section-kicker">Code Hint</p>
          <h2>把概念和代码片段对应起来</h2>
          <pre className="code-window">{lesson.codeHint}</pre>
        </div>

        <div className="mini-panel">
          <p className="section-kicker">Practice</p>
          <h3>现在可以立刻做的小练习</h3>
          <p>{lesson.practice}</p>
          {nextLesson ? (
            <Link className="secondary-button" to={`/lessons/${nextLesson.id}`}>
              下一节：{nextLesson.title}
            </Link>
          ) : (
            <Link className="secondary-button" to="/shared-state">
              回到共享状态页继续实验
            </Link>
          )}
        </div>
      </SectionReveal>
    </motion.div>
  )
}

export default LessonDetailPage
