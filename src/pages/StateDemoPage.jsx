import { motion } from 'framer-motion'
import { useState } from 'react'
import SectionReveal from '../components/SectionReveal.jsx'

const topics = [
  {
    id: 'jsx',
    title: '组件与 JSX',
    note: '组件就是可以复用的界面函数，JSX 只是更像 HTML 的写法。',
  },
  {
    id: 'router',
    title: '路由切换',
    note: '路径改变时，React Router 会换掉当前页面组件。',
  },
  {
    id: 'state',
    title: '共享状态',
    note: '当多个页面都依赖同一份数据时，就需要把状态提到更上层。',
  },
]

function StateDemoPage() {
  // useState 最适合这种“只属于当前页面”的本地交互状态。
  const [count, setCount] = useState(0)
  const [nickname, setNickname] = useState('刚入门的你')
  const [activeTopic, setActiveTopic] = useState(topics[0].id)

  const selectedTopic =
    topics.find((topic) => topic.id === activeTopic) ?? topics[0]

  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <section className="page-intro">
        <p className="eyebrow">Local State / useState</p>
        <h1 className="page-title">先从页面自己的状态开始理解 React</h1>
        <p className="page-text">
          本页所有交互都只影响当前页面，所以最适合用 useState。你可以把它理解为“组件自己的小记忆”。
        </p>
      </section>

      <div className="demo-grid">
        <SectionReveal className="demo-panel">
          <p className="panel-kicker">Demo A · 数字状态</p>
          <h2>计数器是最小、也最经典的状态练习</h2>
          <p>
            `count` 负责保存当前数字，`setCount` 负责告诉 React
            “我要更新它了”，然后 React 会重新渲染界面。
          </p>

          <div className="counter-cluster">
            <motion.button
              type="button"
              className="round-button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setCount((current) => Math.max(current - 1, 0))}
            >
              -1
            </motion.button>

            <motion.div
              key={count}
              className="counter-value"
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
            >
              {count}
            </motion.div>

            <motion.button
              type="button"
              className="round-button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setCount((current) => current + 1)}
            >
              +1
            </motion.button>
          </div>
        </SectionReveal>

        <SectionReveal className="demo-panel" delay={0.08}>
          <p className="panel-kicker">Demo B · 输入同步</p>
          <h2>输入框的值可以实时写回状态</h2>
          <p>
            当你在输入框里敲字时，`onChange` 会不断触发，把最新文本放进
            `nickname` 里，所以右侧预览也会立刻变。
          </p>

          <label className="field-block">
            <span>给自己起一个学习昵称</span>
            <input
              value={nickname}
              onChange={(event) => setNickname(event.target.value)}
              placeholder="比如：会坚持练习的你"
            />
          </label>

          <motion.div
            className="preview-bubble"
            initial={{ opacity: 0.85 }}
            animate={{ opacity: 1, y: [0, -3, 0] }}
            transition={{ duration: 0.4 }}
          >
            <span>实时预览</span>
            <strong>{nickname || '还没有输入昵称'}</strong>
          </motion.div>
        </SectionReveal>
      </div>

      <SectionReveal className="demo-panel demo-panel-wide" delay={0.12}>
        <p className="panel-kicker">Demo C · 多个状态协作</p>
        <h2>一个页面里完全可以同时管理多份本地状态</h2>
        <p>
          这里的 `activeTopic` 会控制当前选中的学习主题。点不同按钮时，
          React 会只更新和它相关的显示部分。
        </p>

        <div className="topic-switcher">
          {topics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              className={`topic-pill ${
                activeTopic === topic.id ? 'topic-pill-active' : ''
              }`}
              onClick={() => setActiveTopic(topic.id)}
            >
              {topic.title}
            </button>
          ))}
        </div>

        <motion.div
          key={selectedTopic.id}
          className="topic-preview"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32 }}
        >
          <span>当前选中主题</span>
          <strong>{selectedTopic.title}</strong>
          <p>{selectedTopic.note}</p>
          <small>
            刷新页面后，这些本地状态会回到初始值，因为我们没有做持久化存储。
          </small>
        </motion.div>
      </SectionReveal>
    </motion.div>
  )
}

export default StateDemoPage
