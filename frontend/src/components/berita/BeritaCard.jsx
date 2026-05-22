import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'

const BeritaCard = ({ berita, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card group"
    >
      <Link to={`/berita/${berita.id}`}>
        <div className="relative overflow-hidden h-48">
          <img 
            src={berita.image} 
            alt={berita.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-4 left-4 bg-accent-500 text-primary-900 px-3 py-1 rounded-full text-sm font-semibold">
            {berita.category}
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-center text-sm text-secondary-500 mb-2">
            <span>{format(new Date(berita.date), 'dd MMMM yyyy', { locale: id })}</span>
            <span className="mx-2">•</span>
            <span>By {berita.author}</span>
          </div>
          <h3 className="text-xl font-bold text-primary-800 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
            {berita.title}
          </h3>
          <p className="text-secondary-600 mb-4 line-clamp-3">
            {berita.excerpt}
          </p>
          <div className="flex items-center text-primary-600 font-semibold">
            Baca Selengkapnya
            <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}

export default BeritaCard