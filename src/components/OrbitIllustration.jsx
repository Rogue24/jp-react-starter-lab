import { motion } from 'framer-motion'

const orbitNodes = [
  { label: 'URL', value: 'Router', className: 'orbit-node-a' },
  { label: 'State', value: 'Context', className: 'orbit-node-b' },
  { label: 'Motion', value: 'Framer', className: 'orbit-node-c' },
]

function OrbitIllustration() {
  return (
    <motion.div
      className="orbit-visual"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      <div className="orbit-grid" />
      <motion.div
        className="orbit-core"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY }}
      >
        <span>React</span>
        <strong>Starter Lab</strong>
      </motion.div>

      <motion.div
        className="orbit-ring orbit-ring-large"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
      />
      <motion.div
        className="orbit-ring orbit-ring-small"
        animate={{ rotate: -360 }}
        transition={{ duration: 16, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
      />

      {orbitNodes.map((node, index) => (
        <motion.div
          key={node.label}
          className={`orbit-node ${node.className}`}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            delay: 0.2 + index * 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <span>{node.label}</span>
          <strong>{node.value}</strong>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default OrbitIllustration
