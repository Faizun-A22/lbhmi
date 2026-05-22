import { FaGavel, FaHandsHelping, FaBalanceScale, FaBook, FaBullhorn } from 'react-icons/fa'
import LayananCard from './LayananCard'
import SectionTitle from '../common/SectionTitle'

const LayananSection = () => {
  const layananList = [
    {
      icon: FaGavel,
      title: "Konsultasi Hukum",
      description: "Konsultasi hukum gratis untuk masyarakat yang membutuhkan bantuan dan arahan hukum.",
      link: "/layanan#konsultasi"
    },
    {
      icon: FaHandsHelping,
      title: "Pendampingan Hukum",
      description: "Pendampingan hukum oleh advokat profesional dalam proses hukum yang dihadapi.",
      link: "/layanan#pendampingan"
    },
    {
      icon: FaBalanceScale,
      title: "Bantuan Litigasi",
      description: "Bantuan hukum dalam proses litigasi di pengadilan untuk membela hak-hak klien.",
      link: "/layanan#litigasi"
    },
    {
      icon: FaBook,
      title: "Edukasi Hukum",
      description: "Program edukasi dan penyuluhan hukum untuk meningkatkan kesadaran hukum masyarakat.",
      link: "/layanan#edukasi"
    },
    {
      icon: FaBullhorn,
      title: "Advokasi Kebijakan",
      description: "Advokasi kebijakan publik untuk mendorong terciptanya kebijakan yang berkeadilan.",
      link: "/layanan#advokasi"
    }
  ]

  return (
    <section className="section bg-secondary-50">
      <div className="container-custom">
        <SectionTitle 
          title="Layanan Bantuan Hukum" 
          subtitle="Kami menyediakan berbagai layanan hukum untuk membantu masyarakat mendapatkan keadilan"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {layananList.map((layanan, index) => (
            <LayananCard key={index} {...layanan} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default LayananSection