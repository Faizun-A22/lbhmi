import { Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import Home from '../pages/Home'
import Tentang from '../pages/Tentang'
import Layanan from '../pages/Layanan'
import Berita from '../pages/Berita'
import DetailBerita from '../pages/DetailBerita'
import Pengaduan from '../pages/Pengaduan'
import Kontak from '../pages/Kontak'
import NotFound from '../pages/NotFound'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="tentang" element={<Tentang />} />
        <Route path="layanan" element={<Layanan />} />
        <Route path="berita" element={<Berita />} />
        <Route path="berita/:id" element={<DetailBerita />} />
        <Route path="pengaduan" element={<Pengaduan />} />
        <Route path="kontak" element={<Kontak />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes