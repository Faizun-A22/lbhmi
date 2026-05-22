import { useState } from 'react'
import { motion } from 'framer-motion'
import BeritaCard from '../components/berita/BeritaCard'
import SectionTitle from '../components/common/SectionTitle'
import { dummyBerita } from '../data/dummyBerita'

const Berita = () => {
  const [filter, setFilter] = useState('semua')
  
  const categories = ['semua', 'Kegiatan', 'Layanan', 'Advokasi', 'Edukasi', 'Pengumuman']
  
  const filteredBerita = filter === 'semua' 
    ? dummyBerita 
    : dummyBerita.filter(berita => berita.category === filter)

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-primary-800 text-white py-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold mb-4">Berita & Kegiatan</h1>
            <p className="text-xl text-primary-200">
              Informasi terbaru tentang kegiatan, advokasi, dan artikel hukum dari LBH HMI
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-secondary-50 sticky top-16 z-40">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  filter === category
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-secondary-700 hover:bg-primary-50'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Berita List */}
      <section className="section">
        <div className="container-custom">
          {filteredBerita.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBerita.map((berita, index) => (
                <BeritaCard key={berita.id} berita={berita} index={index} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-secondary-600 text-lg">Tidak ada berita dalam kategori ini.</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Berita