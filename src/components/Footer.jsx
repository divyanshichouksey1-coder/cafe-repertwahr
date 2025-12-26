import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, Heart } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-charcoal text-parchment py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-serif font-bold mb-4">
              कैफे रिपोर्टवाहर
            </h3>
            <p className="text-parchment/70 mb-4">
              Where Art Meets Appetite. Lucknow's favorite destination for food,
              culture, and community.
            </p>
            <div className="flex items-center gap-2">
              <Heart className="text-burgundy" size={20} />
              <span className="text-parchment/80">LGBTQ+ Friendly</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-xl font-semibold mb-4">Contact</h4>
            <div className="space-y-3 text-parchment/70">
              <div className="flex items-start gap-3">
                <MapPin className="flex-shrink-0 mt-1" size={18} />
                <p>
                  3rd floor, Kala Niketan<br />
                  Maruti Puram, Lucknow
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <a
                  href="tel:+919170575793"
                  className="hover:text-parchment transition-colors"
                >
                  +91 91705 75793
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} />
                <p>Open: 12 PM - 11 PM</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-parchment/70">
              <li>
                <a
                  href="#menu"
                  className="hover:text-parchment transition-colors"
                >
                  Menu
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  className="hover:text-parchment transition-colors"
                >
                  Events
                </a>
              </li>
              <li>
                <a
                  href="#bookstore"
                  className="hover:text-parchment transition-colors"
                >
                  Bookstore
                </a>
              </li>
              <li>
                <button
                  onClick={() =>
                    document
                      .querySelector('#menu')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-parchment transition-colors"
                >
                  Order Online
                </button>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-parchment/20 pt-8 text-center text-parchment/60">
          <p>
            © {new Date().getFullYear()} Cafe Repertwahr. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

