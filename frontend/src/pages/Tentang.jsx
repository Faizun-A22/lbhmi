import { motion } from 'framer-motion'
import SectionTitle from '../components/common/SectionTitle'

const Tentang = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-primary-800 text-white py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Tentang LBH HMI</h1>
            <p className="text-xl text-primary-200 max-w-2xl mx-auto">
              Lembaga Bantuan Hukum Himpunan Mahasiswa Islam
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sejarah */}
      <section className="section">
        <div className="container-custom">
          <SectionTitle title="Sejarah" subtitle="Perjalanan panjang LBH HMI dalam memperjuangkan keadilan" />
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="prose prose-lg max-w-none"
            >
              <p className="text-secondary-700 leading-relaxed mb-4">
                LBH HMI didirikan pada tahun 1985 sebagai respons terhadap kebutuhan masyarakat akan 
                bantuan hukum yang mudah diakses dan berkualitas. Berawal dari keprihatinan terhadap 
                banyaknya masyarakat yang tidak mendapatkan akses keadilan karena keterbatasan ekonomi 
                dan pengetahuan hukum.
              </p>
              <p className="text-secondary-700 leading-relaxed mb-4">
                Sejak awal berdirinya, LBH HMI telah berkomitmen untuk memberikan bantuan hukum secara 
                cuma-cuma bagi masyarakat tidak mampu serta melakukan advokasi kebijakan publik yang 
                berpihak pada keadilan sosial.
              </p>
              <p className="text-secondary-700 leading-relaxed">
                Hingga saat ini, LBH HMI telah membantu ribuan kasus hukum di berbagai daerah dan 
                terus berkembang menjadi lembaga bantuan hukum yang kredibel dan dipercaya masyarakat.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visi Misi Detail */}
      <section className="section bg-secondary-50">
        <div className="container-custom">
          <SectionTitle title="Visi & Misi" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-primary-800 mb-4">Visi</h3>
              <p className="text-secondary-700 leading-relaxed">
                Menjadi lembaga bantuan hukum terdepan dalam mewujudkan supremasi hukum dan keadilan 
                sosial bagi seluruh rakyat Indonesia berdasarkan Pancasila dan UUD 1945.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl p-8 shadow-lg"
            >
              <h3 className="text-2xl font-bold text-primary-800 mb-4">Misi</h3>
              <ul className="space-y-3 text-secondary-700">
                <li className="flex items-start">
                  <span className="text-primary-600 font-bold mr-2">1.</span>
                  Memberikan bantuan hukum dan pendampingan hukum gratis bagi masyarakat tidak mampu
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 font-bold mr-2">2.</span>
                  Melakukan advokasi dan pembelaan hak asasi manusia
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 font-bold mr-2">3.</span>
                  Menyelenggarakan pendidikan dan penyuluhan hukum bagi masyarakat
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 font-bold mr-2">4.</span>
                  Mendorong reformasi hukum dan kebijakan publik yang berkeadilan
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 font-bold mr-2">5.</span>
                  Membangun kerjasama dengan berbagai pihak untuk penguatan akses keadilan
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section className="section">
        <div className="container-custom">
          <SectionTitle title="Struktur Organisasi" />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-6">
                <div className="w-32 h-32 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 text-4xl font-bold">1</span>
                </div>
                <h4 className="font-bold text-xl text-primary-800 mb-2">Ketua</h4>
                <p className="text-secondary-600">Mengkoordinasikan seluruh kegiatan organisasi</p>
              </div>
              <div className="p-6">
                <div className="w-32 h-32 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 text-4xl font-bold">2</span>
                </div>
                <h4 className="font-bold text-xl text-primary-800 mb-2">Sekretaris</h4>
                <p className="text-secondary-600">Mengelola administrasi dan dokumentasi</p>
              </div>
              <div className="p-6">
                <div className="w-32 h-32 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 text-4xl font-bold">3</span>
                </div>
                <h4 className="font-bold text-xl text-primary-800 mb-2">Bendahara</h4>
                <p className="text-secondary-600">Mengelola keuangan organisasi</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Legalitas */}
      <section className="section bg-secondary-50">
        <div className="container-custom">
          <SectionTitle title="Legalitas" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-8 max-w-3xl mx-auto"
          >
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-primary-800">Akta Notaris</h4>
                  <p className="text-secondary-600">No. 1234 Tanggal 1 Januari 1985</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-primary-800">SK Kemenkumham</h4>
                  <p className="text-secondary-600">No. AHU-12345.AH.01.01 Tahun 2020</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-primary-800">NPWP</h4>
                  <p className="text-secondary-600">00.000.000.0-000.000</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Tentang