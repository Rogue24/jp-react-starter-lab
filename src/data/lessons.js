export const lessons = [
  {
    id: 'routing-basics',
    order: '01',
    title: '让 URL 决定你在看哪一页',
    summary:
      'React Router 会把浏览器地址和组件树连接起来，让单页应用也拥有“像多页面一样”的浏览体验。',
    intro:
      '当地址栏从 / 切到 /shared-state 时，你并没有刷新整个页面，而是 React Router 根据路径换了一棵页面子树。',
    highlights: [
      'BrowserRouter 把浏览器地址栏变化同步给 React。',
      'Routes 和 Route 负责声明“路径对应哪个页面组件”。',
      'NavLink 擅长做导航高亮，useNavigate 擅长在代码里主动跳转。',
    ],
    practice:
      '试着把导航点击和按钮跳转都跑一遍，你会更直观地理解“声明式导航”和“命令式导航”的区别。',
    codeHint: 'Route path="/lessons/:lessonId" element={<LessonDetailPage />}',
  },
  {
    id: 'shared-state',
    order: '02',
    title: '把共享状态提到组件树上层',
    summary:
      '当多个页面都需要读取同一份数据时，Context + useReducer 是 React 自带的一套可靠基础方案。',
    intro:
      'Provider 放在顶层后，Header、首页、共享状态页都能看到同一份学习进度，所以你会立刻感受到“全局状态”的存在。',
    highlights: [
      'Context 负责“把数据送到更深层的组件树”。',
      'useReducer 负责统一整理“状态怎么被修改”。',
      'dispatch(action) 的思路很像“发一个动作，再让 reducer 决定状态如何变化”。',
    ],
    practice:
      '去共享状态页连续点击几次“完成一节课程”，然后回到首页，看顶部和首页的数据是否一起更新。',
    codeHint:
      "dispatch({ type: 'complete_lesson' }) // 触发一次共享状态更新",
  },
  {
    id: 'motion-feedback',
    order: '03',
    title: '让动效成为界面反馈的一部分',
    summary:
      '动效不只是为了炫，它还可以帮助用户感受到“刚刚发生了什么”：页面进入了、按钮被点了、状态更新了。',
    intro:
      '在这个项目里，路由切换、页面模块进入视口、按钮悬停与进度条增长都带了轻量动效，它们共同构成了更顺手的阅读体验。',
    highlights: [
      'AnimatePresence 适合做页面进入与离场。',
      'whileHover / whileTap 适合给按钮加微交互反馈。',
      '动画要服务信息层级，而不是喧宾夺主。',
    ],
    practice:
      '注意观察首页首屏的分层入场、共享状态页的进度条变化，以及滚动时模块的出现方式。',
    codeHint:
      '<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} />',
  },
]
