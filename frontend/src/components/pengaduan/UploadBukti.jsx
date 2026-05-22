import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { FiUpload, FiFile, FiX, FiImage, FiFileText } from 'react-icons/fi'
import { motion, AnimatePresence } from 'framer-motion'

const UploadBukti = ({ onFilesChange }) => {
  const [files, setFiles] = useState([])

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      name: file.name,
      size: file.size,
      type: file.type
    }))
    
    const updatedFiles = [...files, ...newFiles]
    setFiles(updatedFiles)
    onFilesChange(updatedFiles)
  }, [files, onFilesChange])

  const removeFile = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index)
    setFiles(updatedFiles)
    onFilesChange(updatedFiles)
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
      'application/pdf': ['.pdf']
    },
    maxSize: 5242880 // 5MB
  })

  const getFileIcon = (fileType) => {
    if (fileType.startsWith('image/')) return <FiImage className="text-primary-600" />
    return <FiFileText className="text-primary-600" />
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-semibold text-secondary-700 mb-2">
        Upload Bukti (Opsional)
      </label>
      
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-300 ${
          isDragActive
            ? 'border-primary-600 bg-primary-50'
            : 'border-secondary-300 hover:border-primary-400 hover:bg-primary-50'
        }`}
      >
        <input {...getInputProps()} />
        <FiUpload className="mx-auto text-4xl text-secondary-400 mb-4" />
        <p className="text-secondary-600">
          {isDragActive
            ? 'Lepaskan file di sini'
            : 'Seret & lepas file di sini, atau klik untuk memilih file'}
        </p>
        <p className="text-sm text-secondary-400 mt-2">
          Format: JPG, PNG, PDF (Max 5MB)
        </p>
      </div>

      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-2"
          >
            <h4 className="font-semibold text-secondary-700">File Terupload:</h4>
            {files.map((file, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center justify-between bg-secondary-50 rounded-lg p-3"
              >
                <div className="flex items-center space-x-3 flex-1">
                  {file.preview ? (
                    <img src={file.preview} alt={file.name} className="w-10 h-10 object-cover rounded" />
                  ) : (
                    getFileIcon(file.type)
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-secondary-700">{file.name}</p>
                    <p className="text-xs text-secondary-500">{formatFileSize(file.size)}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFile(index)}
                  className="text-red-500 hover:text-red-700 transition-colors p-1"
                >
                  <FiX size={20} />
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default UploadBukti