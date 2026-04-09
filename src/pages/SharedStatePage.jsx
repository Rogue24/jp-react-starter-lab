import { AnimatePresence, motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import SectionReveal from '../components/SectionReveal.jsx'
import { useAppState } from '../context/useAppState.js'
import { lessons } from '../data/lessons.js'

const learningTracks = ['组件、路由与状态', '专注练习节奏', '动效与界面反馈']

function SharedStatePage() {
  const navigate = useNavigate()
  const { state, dispatch } = useAppState()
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
      <section className="page-intro">
        <p className="eyebrow">Shared State / Context + useReducer</p>
        <h1 className="page-title">把共享数据提到应用顶层后，多个页面就能一起看到它</h1>
        <p className="page-text">
          你在这里点按钮，顶部状态条和首页数据也会跟着变。这就是“共享状态”和“局部状态”的关键差别。
        </p>
      </section>

      <div className="shared-grid">
        <SectionReveal className="demo-panel demo-panel-emphasis">
          <p className="panel-kicker">Global Snapshot</p>
          <h2>这就是当前整套应用共用的一份状态</h2>
          <p>
            reducer 会接收一个 action，然后返回下一份状态。这样更新逻辑就不会散落在很多页面里。
          </p>

          <div className="progress-shell">
            <div className="progress-meta">
              <span>学习完成度</span>
              <strong>{completionRate}%</strong>
            </div>
            <div className="progress-track">
              <motion.div
                className="progress-bar"
                animate={{ width: `${completionRate}%` }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          <div className="action-grid">
            <motion.button
              type="button"
              className="primary-button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => dispatch({ type: 'complete_lesson' })}
            >
              完成一节课程
            </motion.button>
            <motion.button
              type="button"
              className="ghost-button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => dispatch({ type: 'increase_streak' })}
            >
              连续学习 +1 天
            </motion.button>
            <motion.button
              type="button"
              className="ghost-button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => dispatch({ type: 'toggle_focus_mode' })}
            >
              {state.focusMode ? '关闭专注模式' : '开启专注模式'}
            </motion.button>
            <motion.button
              type="button"
              className="ghost-button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => dispatch({ type: 'reset_demo' })}
            >
              重置演示状态
            </motion.button>
          </div>

          <label className="field-block">
            <span>切换当前学习主题</span>
            <select
              value={state.currentTrack}
              onChange={(event) =>
                dispatch({ type: 'set_track', payload: event.target.value })
              }
            >
              {learningTracks.map((track) => (
                <option key={track} value={track}>
                  {track}
                </option>
              ))}
            </select>
          </label>

          <AnimatePresence>
            {state.focusMode ? (
              <motion.div
                className="focus-banner"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32 }}
              >
                专注模式开启后，页面会切换成更克制的视觉节奏，提醒你现在在做“学习动作”而不是随便浏览。
              </motion.div>
            ) : null}
          </AnimatePresence>
        </SectionReveal>

        <SectionReveal className="mini-panel" delay={0.1}>
          <p className="panel-kicker">Reducer Flow</p>
          <h3>状态变化背后的三步</h3>
          <ol className="reading-steps">
            <li>页面里先触发一个 action，比如 `complete_lesson`。</li>
            <li>reducer 收到 action 后，决定下一份 state 长什么样。</li>
            <li>所有正在读取这份 state 的组件一起更新界面。</li>
          </ol>

          <pre className="code-window">
            {JSON.stringify(state, null, 2)}
          </pre>

          <motion.button
            type="button"
            className="secondary-button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/lessons/shared-state')}
          >
            带着这份状态去看课程页
          </motion.button>
        </SectionReveal>
      </div>
    </motion.div>
  )
}

export default SharedStatePage
