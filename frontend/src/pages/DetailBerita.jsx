import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'
import { FaCalendar, FaUser, FaFolder, FaShare, FaFacebook, FaTwitter, FaWhatsapp } from 'react-icons/fa'
import { dummyBerita } from '../data/dummyBerita'
import BeritaCard from '../components/berita/BeritaCard'

const DetailBerita = () => {
  const { id } = useParams()
  const berita = dummyBerita.find(b => b.id === parseInt(id))
  const relatedBerita = dummyBerita.filter(b => b.id !== parseInt(id)).slice(0, 3)

  if (!berita) {
    return (
      <div className="pt-32 text-center">
        <h1 className="text-2xl font-bold text-primary-800">Berita tidak ditemukan</h1>
        <Link to="/berita" className="text-primary-600 mt-4 inline-block">Kembali ke Berita</Link>
      </div>
    )
  }

  return (
    <div className="pt-20">
      <article className="section">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="flex items-center gap-4 text-sm text-secondary-500 mb-4">
                <span className="bg-accent-500 text-primary-900 px-3 py-1 rounded-full text-xs font-semibold">
                  {berita.category}
                </span>
                <div className="flex items-center">
                  <FaCalendar className="mr-1" size={12} />
                  <span>{format(new Date(berita.date), 'dd MMMM yyyy', { locale: id })}</span>
                </div>
                <div className="flex items-center">
                  <FaUser className="mr-1" size={12} />
                  <span>{berita.author}</span>
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-800 mb-4">
                {berita.title}
              </h1>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <img 
                src={berita.image} 
                alt={berita.title}
                className="w-full rounded-xl shadow-lg"
              />
            </motion.div>

            {/* Share Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center gap-3 mb-8"
            >
              <span className="text-secondary-600">Bagikan:</span>
              <button className="p-2 bg-[#1877f2] text-white rounded-full hover:scale-110 transition-transform">
                <FaFacebook size={18} />
              </button>
              <button className="p-2 bg-[#1da1f2] text-white rounded-full hover:scale-110 transition-transform">
                <FaTwitter size={18} />
              </button>
              <button className="p-2 bg-[#25d366] text-white rounded-full hover:scale-110 transition-transform">
                <FaWhatsapp size={18} />
              </button>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="prose prose-lg max-w-none mb-12"
            >
              <p className="text-secondary-700 leading-relaxed mb-4">{berita.content}</p>
              <p className="text-secondary-700 leading-relaxed mb-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt 
                ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco 
                laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-secondary-700 leading-relaxed">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
                pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt 
                mollit anim id est laborum.
              </p>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="border-t border-b border-secondary-200 py-6 mb-12"
            >
              <div className="flex flex-wrap gap-2">
                <span className="font-semibold text-secondary-700">Tags:</span>
                {berita.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-secondary-100 rounded-full text-sm text-secondary-600">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Related Berita */}
            {relatedBerita.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-primary-800 mb-6">Berita Terkait</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedBerita.map((item, index) => (
                    <BeritaCard key={item.id} berita={item} index={index} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    </div>
  )
}

export default DetailBerita