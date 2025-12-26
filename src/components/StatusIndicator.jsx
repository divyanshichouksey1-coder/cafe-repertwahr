import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'

function StatusIndicator() {
  const [status, setStatus] = useState({ isOpen: false, message: '' })

  useEffect(() => {
    const updateStatus = () => {
      const now = new Date()
      const currentHour = now.getHours()
      const currentMinute = now.getMinutes()
      
      // Cafe opens at 12 PM (12:00) and closes at 11 PM (23:00)
      const openHour = 12
      const closeHour = 23
      
      if (currentHour >= openHour && currentHour < closeHour) {
        setStatus({ isOpen: true, message: 'Open Now' })
      } else if (currentHour === closeHour) {
        setStatus({ isOpen: false, message: 'Closed · Opens at 12 PM' })
      } else {
        setStatus({ isOpen: false, message: 'Closed · Opens at 12 PM' })
      }
    }

    updateStatus()
    const interval = setInterval(updateStatus, 60000) // Update every minute

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-24 md:top-4 right-2 md:right-4 z-50 bg-burgundy text-parchment px-3 md:px-4 py-1.5 md:py-2 rounded-full shadow-lg flex items-center gap-1.5 md:gap-2"
    >
      <Clock size={14} className="md:w-4 md:h-4" />
      <span className="text-xs md:text-sm font-medium">{status.message}</span>
      <div
        className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full ${
          status.isOpen ? 'bg-green-400' : 'bg-gray-400'
        }`}
      />
    </motion.div>
  )
}

export default StatusIndicator

