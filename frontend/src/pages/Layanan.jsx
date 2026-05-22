import { motion } from 'framer-motion'
import { FaGavel, FaHandsHelping, FaBalanceScale, FaBook, FaBullhorn, FaCheckCircle } from 'react-icons/fa'
import SectionTitle from '../components/common/SectionTitle'

const Layanan = () => {
  const layananDetail = [
    {
      icon: FaGavel,
      title: "Konsultasi Hukum",
      description: "Layanan konsultasi hukum gratis untuk masyarakat yang membutuhkan arahan dan solusi hukum.",
      features: [
        "Konsultasi tatap muka di kantor",
        "Konsultasi via telepon/online",
        "Analisis awal perkara",
        "Rekomendasi tindakan hukum"
      ]
    },
    {
      icon: FaHandsHelping,
      title: "Pendampingan Hukum",
      description: "Pendampingan hukum oleh advokat profesional dalam setiap proses hukum yang dihadapi.",
      features: [
        "Pendampingan di kepolisian",
        "Pendampingan di kejaksaan",
        "Pendampingan di pengadilan",
        "Pendampingan di lembaga terkait"
      ]
    },
    {
      icon: FaBalanceScale,
      title: "Bantuan Litigasi",
      description: "Bantuan hukum dalam proses litigasi di pengadilan untuk membela hak-hak klien.",
      features: [
        "Penyusunan gugatan/permohonan",
        "Penyusunan kontra memori",
        "Pembelaan di persidangan",
        "Upaya hukum banding/kasasi"
      ]
    },
    {
      icon: FaBook,
      title: "Edukasi Hukum",
      description: "Program edukasi dan penyuluhan hukum untuk meningkatkan kesadaran hukum masyarakat.",
      features: [
        "Penyuluhan hukum di masyarakat",
        "Pelatihan paralegal",
        "Seminar dan workshop hukum",
        "Publikasi artikel hukum"
      ]
    },
    {
      icon: FaBullhorn,
      title: "Advokasi Kebijakan",
      description: "Advokasi kebijakan publik untuk mendorong terciptanya kebijakan yang berkeadilan.",
      features: [
        "Analisis kebijakan publik",
        "Advokasi legislasi",
        "Pengawasan kebijakan",
        "Litigasi kebijakan publik"
      ]
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Layanan Kami</h1>
            <p className="text-xl text-primary-100">
              Berbagai layanan hukum profesional untuk membantu Anda mendapatkan keadilan
            </p>
          </motion.div>
        </div>
      </section>

      {/* Daftar Layanan */}
      <section className="section">
        <div className="container-custom">
          <div className="space-y-12">
            {layananDetail.map((layanan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-3">
                  <div className="bg-primary-50 p-8 flex flex-col items-center justify-center text-center">
                    <layanan.icon className="text-primary-600 text-5xl mb-4" />
                    <h3 className="text-2xl font-bold text-primary-800">{layanan.title}</h3>
                  </div>
                  <div className="md:col-span-2 p-8">
                    <p className="text-secondary-700 mb-6">{layanan.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {layanan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <FaCheckCircle className="text-primary-600" />
                          <span className="text-secondary-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-primary-600 rounded-xl p-8 text-center text-white max-w-4xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Butuh Bantuan Hukum?</h2>
            <p className="mb-6">Hubungi kami sekarang untuk mendapatkan konsultasi dan pendampingan hukum</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/pengaduan" className="bg-accent-500 hover:bg-accent-600 text-primary-900 font-bold py-3 px-8 rounded-lg transition-all duration-300">
                Laporkan Kasus
              </a>
              <a href="/kontak" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-800 font-semibold py-3 px-8 rounded-lg transition-all duration-300">
                Hubungi Kami
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Layanan