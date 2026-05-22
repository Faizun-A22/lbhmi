import { FaWhatsapp } from 'react-icons/fa'
import { motion } from 'framer-motion'

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/628123456789?text=Halo%20LBH%20HMI%2C%20saya%20ingin%20konsultasi"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg z-50 hover:shadow-xl transition-all duration-300"
    >
      <FaWhatsapp size={28} />
    </motion.a>
  )
}

export default WhatsAppButton