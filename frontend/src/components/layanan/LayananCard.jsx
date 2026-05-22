import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const LayananCard = ({ icon: Icon, title, description, link }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="card group"
    >
      <div className="p-6">
        <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors duration-300">
          <Icon className="text-primary-600 group-hover:text-white transition-colors duration-300" size={32} />
        </div>
        <h3 className="text-xl font-bold text-primary-800 mb-2">{title}</h3>
        <p className="text-secondary-600 mb-4">{description}</p>
        <Link 
          to={link} 
          className="text-primary-600 font-semibold hover:text-primary-700 transition-colors inline-flex items-center"
        >
          Selengkapnya
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </motion.div>
  )
}

export default LayananCard