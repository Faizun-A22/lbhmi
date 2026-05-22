import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

const HeroSection = () => {
  const slides = [
    {
      title: "Membela Hak dan Keadilan Masyarakat",
      subtitle: "LBH HMI hadir memberikan bantuan hukum, advokasi, dan pendampingan kepada masyarakat secara profesional.",
      image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1200",
      buttonText: "Laporkan Kasus",
      buttonLink: "/pengaduan"
    },
    {
      title: "Konsultasi Hukum Gratis",
      subtitle: "Dapatkan konsultasi hukum gratis dari advokat dan paralegal profesional kami.",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200",
      buttonText: "Konsultasi Sekarang",
      buttonLink: "/kontak"
    },
    {
      title: "Advokasi untuk Keadilan",
      subtitle: "Bersama LBH HMI, suara masyarakat diperjuangkan untuk mendapatkan keadilan.",
      image: "https://images.unsplash.com/photo-1447968954315-3f0c44f7313c?w=1200",
      buttonText: "Pelajari Lebih Lanjut",
      buttonLink: "/tentang"
    }
  ]

  return (
    <div className="relative h-screen min-h-[600px]">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div 
              className="relative h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-800/70"></div>
              <div className="relative h-full flex items-center">
                <div className="container-custom">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-2xl"
                  >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 mb-8">
                      {slide.subtitle}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link
                        to={slide.buttonLink}
                        className="bg-accent-500 hover:bg-accent-600 text-primary-900 font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 text-center"
                      >
                        {slide.buttonText}
                      </Link>
                      <Link
                        to="/layanan"
                        className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-800 font-semibold py-3 px-8 rounded-lg transition-all duration-300 text-center"
                      >
                        Lihat Layanan
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default HeroSection