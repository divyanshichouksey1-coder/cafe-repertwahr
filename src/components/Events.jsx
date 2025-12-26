import { motion } from 'framer-motion'
import { Music, Theater } from 'lucide-react'

function Events() {
  const events = [
    {
      type: 'Theater',
      title: 'Live Theater Performance',
      date: 'Every Friday, 7 PM',
      description: 'Experience captivating live performances in our intimate theater space.',
      icon: Theater,
    },
    {
      type: 'Music',
      title: 'Acoustic Sessions',
      date: 'Every Saturday, 6 PM',
      description: 'Enjoy soulful acoustic music while you dine.',
      icon: Music,
    },
    {
      type: 'Theater',
      title: 'Poetry Reading',
      date: 'Every Sunday, 5 PM',
      description: 'Join us for an evening of poetry and spoken word.',
      icon: Theater,
    },
  ]

  return (
    <section id="events" className="py-20 bg-gradient-to-b from-parchment to-burgundy/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-burgundy mb-4">
            Events & Performances
          </h2>
          <p className="text-charcoal/70 text-lg">
            Where culture comes alive
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => {
            const Icon = event.icon
            return (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white rounded-lg shadow-lg p-8 text-center"
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-burgundy/10 p-4 rounded-full">
                    <Icon className="text-burgundy" size={40} />
                  </div>
                </div>
                <h3 className="text-2xl font-serif font-semibold text-charcoal mb-2">
                  {event.title}
                </h3>
                <p className="text-burgundy font-medium mb-3">{event.date}</p>
                <p className="text-charcoal/70">{event.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Events

