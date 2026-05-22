import { motion } from 'framer-motion'

const SectionTitle = ({ title, subtitle, centered = true }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${centered ? 'text-center' : ''}`}
    >
      <h2 className="text-3xl md:text-4xl font-bold text-primary-800 mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      <div className={`w-20 h-1 bg-accent-500 rounded-full mt-4 ${centered ? 'mx-auto' : ''}`}></div>
    </motion.div>
  )
}

export default SectionTitle