import { Link } from 'react-router-dom'
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaWhatsapp, FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary-900 text-white pt-12 pb-6">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-primary-600 font-bold text-xl">H</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">LBH HMI</h3>
                <p className="text-sm text-primary-200">Lembaga Bantuan Hukum</p>
              </div>
            </div>
            <p className="text-primary-200 text-sm mb-4">
              Membela Hak dan Keadilan Masyarakat dengan profesional dan integritas tinggi.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="bg-primary-800 p-2 rounded-full hover:bg-primary-700 transition-colors">
                <FaFacebook size={18} />
              </a>
              <a href="#" className="bg-primary-800 p-2 rounded-full hover:bg-primary-700 transition-colors">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="bg-primary-800 p-2 rounded-full hover:bg-primary-700 transition-colors">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="bg-primary-800 p-2 rounded-full hover:bg-primary-700 transition-colors">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Tautan Cepat</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-primary-200 hover:text-white transition-colors">Beranda</Link></li>
              <li><Link to="/tentang" className="text-primary-200 hover:text-white transition-colors">Tentang</Link></li>
              <li><Link to="/layanan" className="text-primary-200 hover:text-white transition-colors">Layanan</Link></li>
              <li><Link to="/berita" className="text-primary-200 hover:text-white transition-colors">Berita</Link></li>
              <li><Link to="/pengaduan" className="text-primary-200 hover:text-white transition-colors">Pengaduan</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Layanan Kami</h4>
            <ul className="space-y-2">
              <li className="text-primary-200">Konsultasi Hukum</li>
              <li className="text-primary-200">Pendampingan Hukum</li>
              <li className="text-primary-200">Bantuan Litigasi</li>
              <li className="text-primary-200">Edukasi Hukum</li>
              <li className="text-primary-200">Advokasi Kebijakan</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Kontak Kami</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="mt-1 text-primary-300" />
                <span className="text-primary-200 text-sm">Jakarta Pusat, Indonesia</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-primary-300" />
                <a href="mailto:info@lbhhmi.or.id" className="text-primary-200 hover:text-white transition-colors text-sm">
                  info@lbhhmi.or.id
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhone className="text-primary-300" />
                <a href="tel:+62123456789" className="text-primary-200 hover:text-white transition-colors text-sm">
                  (021) 1234 5678
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaWhatsapp className="text-primary-300" />
                <a href="https://wa.me/628123456789" className="text-primary-200 hover:text-white transition-colors text-sm">
                  +62 812-3456-789
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-800 pt-6 text-center">
          <p className="text-primary-300 text-sm">
            &copy; {currentYear} LBH HMI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer