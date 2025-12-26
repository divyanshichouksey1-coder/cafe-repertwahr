import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useState } from 'react'

function Reservation({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: 2,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle reservation submission
    alert(`Reservation confirmed for ${formData.name} on ${formData.date} at ${formData.time} for ${formData.guests} guests!`)
    setFormData({ name: '', date: '', time: '', guests: 2 })
    onClose()
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-parchment rounded-lg shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-burgundy text-parchment p-6 flex justify-between items-center">
                <h2 className="text-2xl font-serif font-bold">
                  Table Reservation
                </h2>
                <button
                  onClick={onClose}
                  className="hover:bg-burgundy/80 rounded-full p-1"
                >
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label className="block text-charcoal font-medium mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-charcoal/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy"
                  />
                </div>
                <div>
                  <label className="block text-charcoal font-medium mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2 border border-charcoal/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy"
                  />
                </div>
                <div>
                  <label className="block text-charcoal font-medium mb-2">
                    Time
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-charcoal/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy"
                  />
                </div>
                <div>
                  <label className="block text-charcoal font-medium mb-2">
                    Number of Guests
                  </label>
                  <input
                    type="number"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    min="1"
                    max="10"
                    className="w-full px-4 py-2 border border-charcoal/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-burgundy"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-burgundy text-parchment py-3 rounded-lg font-semibold hover:bg-burgundy/90 transition-colors"
                >
                  Reserve Table
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default Reservation

