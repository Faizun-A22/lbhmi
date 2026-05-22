import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const MobileMenu = ({ isOpen, menuItems }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-x-0 top-16 bg-white shadow-lg z-40 md:hidden"
        >
          <div className="container-custom py-4">
            <div className="flex flex-col space-y-2">
              {menuItems.map((item, index) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-lg font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-secondary-700 hover:text-primary-600 hover:bg-primary-50'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <div className="pt-4">
                <NavLink
                  to="/pengaduan"
                  className="block w-full text-center bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                >
                  Laporkan Kasus
                </NavLink>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default MobileMenu