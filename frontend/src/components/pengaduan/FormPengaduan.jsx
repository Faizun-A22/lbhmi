import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
import UploadBukti from './UploadBukti'
import Button from '../common/Button'

const FormPengaduan = () => {
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm()

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      console.log('Form data:', { ...data, files: uploadedFiles })
      toast.success('Laporan berhasil dikirim! Tim kami akan segera menindaklanjuti.')
      reset()
      setUploadedFiles([])
      setIsSubmitting(false)
    }, 2000)
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-xl shadow-lg p-6 md:p-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Nama Pelapor */}
        <div>
          <label className="block text-sm font-semibold text-secondary-700 mb-2">
            Nama Pelapor <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('nama', { required: 'Nama harus diisi' })}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.nama ? 'border-red-500' : 'border-secondary-300'
            }`}
            placeholder="Masukkan nama lengkap"
          />
          {errors.nama && (
            <p className="text-red-500 text-sm mt-1">{errors.nama.message}</p>
          )}
        </div>

        {/* Nomor HP */}
        <div>
          <label className="block text-sm font-semibold text-secondary-700 mb-2">
            Nomor HP <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            {...register('hp', { 
              required: 'Nomor HP harus diisi',
              pattern: {
                value: /^[0-9]+$/,
                message: 'Nomor HP harus berupa angka'
              }
            })}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.hp ? 'border-red-500' : 'border-secondary-300'
            }`}
            placeholder="081234567890"
          />
          {errors.hp && (
            <p className="text-red-500 text-sm mt-1">{errors.hp.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-secondary-700 mb-2">
            Email
          </label>
          <input
            type="email"
            {...register('email', {
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Format email tidak valid'
              }
            })}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.email ? 'border-red-500' : 'border-secondary-300'
            }`}
            placeholder="email@example.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Jenis Kasus */}
        <div>
          <label className="block text-sm font-semibold text-secondary-700 mb-2">
            Jenis Kasus <span className="text-red-500">*</span>
          </label>
          <select
            {...register('jenisKasus', { required: 'Jenis kasus harus dipilih' })}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.jenisKasus ? 'border-red-500' : 'border-secondary-300'
            }`}
          >
            <option value="">Pilih jenis kasus</option>
            <option value="perdata">Perdata</option>
            <option value="pidana">Pidana</option>
            <option value="tatausaha">Tata Usaha Negara</option>
            <option value="ketenagakerjaan">Ketenagakerjaan</option>
            <option value="hukumkeluarga">Hukum Keluarga</option>
            <option value="lainnya">Lainnya</option>
          </select>
          {errors.jenisKasus && (
            <p className="text-red-500 text-sm mt-1">{errors.jenisKasus.message}</p>
          )}
        </div>

        {/* Lokasi Kejadian */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-secondary-700 mb-2">
            Lokasi Kejadian <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register('lokasi', { required: 'Lokasi kejadian harus diisi' })}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.lokasi ? 'border-red-500' : 'border-secondary-300'
            }`}
            placeholder="Kota, Provinsi"
          />
          {errors.lokasi && (
            <p className="text-red-500 text-sm mt-1">{errors.lokasi.message}</p>
          )}
        </div>

        {/* Kronologi */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold text-secondary-700 mb-2">
            Kronologi Kejadian <span className="text-red-500">*</span>
          </label>
          <textarea
            {...register('kronologi', { required: 'Kronologi kejadian harus diisi' })}
            rows="6"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.kronologi ? 'border-red-500' : 'border-secondary-300'
            }`}
            placeholder="Ceritakan kronologi kejadian secara lengkap dan jelas..."
          ></textarea>
          {errors.kronologi && (
            <p className="text-red-500 text-sm mt-1">{errors.kronologi.message}</p>
          )}
        </div>

        {/* Upload Bukti */}
        <div className="md:col-span-2">
          <UploadBukti onFilesChange={setUploadedFiles} />
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full md:w-auto"
        >
          {isSubmitting ? 'Mengirim...' : 'Kirim Laporan'}
        </Button>
      </div>
    </motion.form>
  )
}

export default FormPengaduan