import { motion } from 'framer-motion'
import { MapPin, Phone, Navigation, Heart } from 'lucide-react'

function LocationInfo() {
  const handleCall = () => {
    window.location.href = 'tel:+919170575793'
  }

  const handleDirections = () => {
    const address = encodeURIComponent('3rd floor, Kala Niketan, Maruti Puram, Lucknow')
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank')
  }

  return (
    <section className="py-20 bg-gradient-to-b from-parchment to-charcoal/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-burgundy mb-4">
            Visit Us
          </h2>
          <p className="text-charcoal/70 text-lg">
            We'd love to see you at our cafe
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-start gap-4 mb-4">
                <MapPin className="text-burgundy flex-shrink-0" size={24} />
                <div>
                  <h3 className="font-serif font-semibold text-xl text-charcoal mb-2">
                    Address
                  </h3>
                  <p className="text-charcoal/70">
                    3rd floor, Kala Niketan<br />
                    Maruti Puram<br />
                    Lucknow, Uttar Pradesh
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCall}
                className="flex items-center gap-2 bg-burgundy text-parchment px-6 py-3 rounded-lg font-semibold hover:bg-burgundy/90 transition-colors"
              >
                <Phone size={20} />
                Call Us
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDirections}
                className="flex items-center gap-2 bg-charcoal text-parchment px-6 py-3 rounded-lg font-semibold hover:bg-charcoal/90 transition-colors"
              >
                <Navigation size={20} />
                Directions
              </motion.button>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-2 bg-parchment border-2 border-burgundy rounded-lg px-4 py-2 w-fit"
            >
              <Heart className="text-burgundy" size={20} />
              <span className="text-charcoal font-medium">LGBTQ+ Friendly</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-lg shadow-lg overflow-hidden"
          >
            <div className="aspect-video bg-charcoal/10 flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.5!2d80.9462!3d26.8467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDUwJzQ4LjEiTiA4MMKwNTYnNDYuMyJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cafe Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default LocationInfo

