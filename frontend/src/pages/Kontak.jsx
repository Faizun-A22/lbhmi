import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp, FaClock, FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa'

const Kontak = () => {
  const contactInfo = [
    {
      icon: FaMapMarkerAlt,
      title: "Alamat Kantor",
      details: ["Jl. Contoh Alamat No. 123", "Jakarta Pusat 10110", "Indonesia"],
      color: "text-primary-600"
    },
    {
      icon: FaPhone,
      title: "Telepon",
      details: ["(021) 1234 5678", "(021) 8765 4321"],
      color: "text-accent-500"
    },
    {
      icon: FaEnvelope,
      title: "Email",
      details: ["info@lbhhmi.or.id", "pengaduan@lbhhmi.or.id"],
      color: "text-primary-600"
    },
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      details: ["+62 812-3456-7890", "+62 812-3456-7891"],
      color: "text-green-500"
    }
  ]

  const officeHours = [
    { day: "Senin - Jumat", hours: "09:00 - 17:00" },
    { day: "Sabtu", hours: "09:00 - 13:00" },
    { day: "Minggu", hours: "Tutup" }
  ]

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-primary-800 text-white py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Hubungi Kami</h1>
            <p className="text-xl text-primary-200 max-w-2xl mx-auto">
              Kami siap membantu Anda. Hubungi kami melalui kontak di bawah ini
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow"
              >
                <info.icon className={`text-4xl mx-auto mb-4 ${info.color}`} />
                <h3 className="text-xl font-bold text-primary-800 mb-3">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-secondary-600">{detail}</p>
                ))}
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div className="h-96 bg-secondary-200 flex items-center justify-center">
                <p className="text-secondary-500">Google Maps akan ditampilkan di sini</p>
              </div>
            </motion.div>

            {/* Office Hours & Social Media */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {/* Office Hours */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <FaClock className="text-primary-600 text-2xl mr-3" />
                  <h3 className="text-xl font-bold text-primary-800">Jam Operasional</h3>
                </div>
                <div className="space-y-2">
                  {officeHours.map((item, index) => (
                    <div key={index} className="flex justify-between py-2 border-b border-secondary-100">
                      <span className="font-medium text-secondary-700">{item.day}</span>
                      <span className="text-secondary-600">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-primary-800 mb-4">Ikuti Kami</h3>
                <div className="flex space-x-4">
                  <a href="#" className="bg-[#1877f2] text-white p-3 rounded-full hover:scale-110 transition-transform">
                    <FaFacebook size={24} />
                  </a>
                  <a href="#" className="bg-[#e4405f] text-white p-3 rounded-full hover:scale-110 transition-transform">
                    <FaInstagram size={24} />
                  </a>
                  <a href="#" className="bg-[#1da1f2] text-white p-3 rounded-full hover:scale-110 transition-transform">
                    <FaTwitter size={24} />
                  </a>
                  <a href="#" className="bg-[#25d366] text-white p-3 rounded-full hover:scale-110 transition-transform">
                    <FaWhatsapp size={24} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Kontak