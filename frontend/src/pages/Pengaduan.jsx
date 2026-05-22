import { motion } from 'framer-motion'
import FormPengaduan from '../components/pengaduan/FormPengaduan'
import { FaShieldAlt, FaClock, FaLock } from 'react-icons/fa'

const Pengaduan = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Laporkan Kasus Anda</h1>
            <p className="text-xl text-primary-100">
              Isi formulir di bawah ini untuk melaporkan kasus hukum yang Anda alami.
              Tim kami akan segera menindaklanjuti laporan Anda.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Info Penting */}
      <section className="py-8 bg-secondary-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center space-x-4 bg-white rounded-lg p-4 shadow-md"
            >
              <FaShieldAlt className="text-primary-600 text-3xl" />
              <div>
                <h3 className="font-bold text-primary-800">Kerahasiaan Terjamin</h3>
                <p className="text-sm text-secondary-600">Data Anda akan dijaga kerahasiaannya</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center space-x-4 bg-white rounded-lg p-4 shadow-md"
            >
              <FaClock className="text-primary-600 text-3xl" />
              <div>
                <h3 className="font-bold text-primary-800">Proses Cepat</h3>
                <p className="text-sm text-secondary-600">Laporan akan diproses dalam 1x24 jam</p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center space-x-4 bg-white rounded-lg p-4 shadow-md"
            >
              <FaLock className="text-primary-600 text-3xl" />
              <div>
                <h3 className="font-bold text-primary-800">Gratis & Aman</h3>
                <p className="text-sm text-secondary-600">Layanan ini gratis dan aman digunakan</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Form Pengaduan */}
      <section className="section">
        <div className="container-custom max-w-4xl">
          <FormPengaduan />
        </div>
      </section>
    </div>
  )
}

export default Pengaduan