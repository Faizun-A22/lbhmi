import { Link } from 'react-router-dom'
import HeroSection from '../components/hero/HeroSection'
import LayananSection from '../components/layanan/LayananSection'
import BeritaSection from '../components/berita/BeritaSection'
import SectionTitle from '../components/common/SectionTitle'
import { motion } from 'framer-motion'
import { FaHandHoldingHeart, FaUsers, FaBalanceScale, FaChartLine } from 'react-icons/fa'

const Home = () => {
  const stats = [
    {
      icon: FaHandHoldingHeart,
      value: "500+",
      label: "Kasus Ditangani",
      color: "text-primary-600"
    },
    {
      icon: FaUsers,
      value: "1000+",
      label: "Klien Terbantu",
      color: "text-accent-500"
    },
    {
      icon: FaBalanceScale,
      value: "50+",
      label: "Advokat Profesional",
      color: "text-primary-600"
    },
    {
      icon: FaChartLine,
      value: "95%",
      label: "Tingkat Kepuasan",
      color: "text-accent-500"
    }
  ]

  return (
    <div className="overflow-hidden">
      <HeroSection />
      
      {/* Tentang Singkat */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-primary-800 mb-4">
                Tentang LBH HMI
              </h2>
              <div className="w-20 h-1 bg-accent-500 rounded-full mb-6"></div>
              <p className="text-secondary-700 mb-4 leading-relaxed">
                Lembaga Bantuan Hukum Himpunan Mahasiswa Islam (LBH HMI) adalah lembaga yang bergerak di bidang 
                pemberian bantuan hukum, advokasi, dan pendampingan hukum bagi masyarakat yang membutuhkan.
              </p>
              <p className="text-secondary-700 mb-6 leading-relaxed">
                Berdiri sejak tahun 1985, LBH HMI telah membantu ribuan kasus hukum dan memberikan pendidikan 
                hukum kepada masyarakat luas dengan semangat keadilan dan kebenaran.
              </p>
              <Link 
                to="/tentang" 
                className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors"
              >
                Baca Selengkapnya
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600" 
                  alt="Tentang LBH HMI"
                  className="rounded-xl shadow-lg w-full"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary-600 text-white p-4 rounded-xl shadow-lg hidden md:block">
                  <p className="font-bold text-lg">Sejak 1985</p>
                  <p className="text-sm">Melayani Masyarakat</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="section bg-secondary-50">
        <div className="container-custom">
          <SectionTitle 
            title="Visi & Misi" 
            subtitle="Komitmen kami dalam memperjuangkan keadilan dan kebenaran"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-md"
            >
              <h3 className="text-2xl font-bold text-primary-800 mb-4">Visi</h3>
              <p className="text-secondary-700 leading-relaxed">
                Terwujudnya masyarakat yang sadar hukum dan mendapatkan keadilan berdasarkan 
                Pancasila dan UUD 1945 melalui pemberdayaan dan pendampingan hukum.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-xl p-8 shadow-md"
            >
              <h3 className="text-2xl font-bold text-primary-800 mb-4">Misi</h3>
              <ul className="space-y-2 text-secondary-700">
                <li>• Memberikan bantuan hukum gratis bagi masyarakat tidak mampu</li>
                <li>• Melakukan advokasi kebijakan publik yang berkeadilan</li>
                <li>• Menyelenggarakan pendidikan dan penyuluhan hukum</li>
                <li>• Membangun jaringan kerjasama dengan lembaga terkait</li>
                <li>• Mengembangkan kapasitas organisasi secara berkelanjutan</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Layanan Section */}
      <LayananSection />

      {/* Statistik */}
      <section className="section bg-primary-800 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className={`text-5xl mx-auto mb-4 ${stat.color}`} />
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-primary-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Berita Section */}
      <BeritaSection />

      {/* CTA Section */}
      <section className="section bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Butuh Bantuan Hukum?
            </h2>
            <p className="text-lg mb-8 text-primary-100">
              Jangan ragu untuk melaporkan kasus Anda. Tim advokat kami siap membantu 
              memberikan pendampingan hukum terbaik untuk Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/pengaduan"
                className="bg-accent-500 hover:bg-accent-600 text-primary-900 font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Laporkan Kasus Sekarang
              </Link>
              <Link
                to="/kontak"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-800 font-semibold py-3 px-8 rounded-lg transition-all duration-300"
              >
                Hubungi Kami
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home