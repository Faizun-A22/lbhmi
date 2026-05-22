import { Link } from 'react-router-dom'
import BeritaCard from './BeritaCard'
import SectionTitle from '../common/SectionTitle'
import { dummyBerita } from '../../data/dummyBerita'

const BeritaSection = () => {
  const recentBerita = dummyBerita.slice(0, 3)

  return (
    <section className="section">
      <div className="container-custom">
        <SectionTitle 
          title="Berita & Kegiatan" 
          subtitle="Informasi terbaru tentang kegiatan, advokasi, dan artikel hukum dari LBH HMI"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {recentBerita.map((berita, index) => (
            <BeritaCard key={berita.id} berita={berita} index={index} />
          ))}
        </div>
        <div className="text-center">
          <Link 
            to="/berita" 
            className="inline-flex items-center bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300"
          >
            Lihat Semua Berita
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default BeritaSection