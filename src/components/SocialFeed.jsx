import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'

function SocialFeed() {
  const instagramPosts = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80',
      caption: 'Cozy corner vibes',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80',
      caption: 'Friday night theater',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400&q=80',
      caption: 'Fresh from the kitchen',
    },
    {
      id: 4,
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80',
      caption: 'Morning coffee ritual',
    },
    {
      id: 5,
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80',
      caption: 'Book nook',
    },
    {
      id: 6,
      image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&q=80',
      caption: 'Live music session',
    },
  ]

  return (
    <section className="py-20 bg-parchment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <Instagram className="text-burgundy" size={48} />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-burgundy mb-4">
            Follow Our Journey
          </h2>
          <p className="text-charcoal/70 text-lg">
            See the artistic vibe of our cafe on Instagram
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="relative aspect-square overflow-hidden rounded-lg shadow-lg group cursor-pointer"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-burgundy/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <p className="text-parchment text-sm font-medium text-center px-2">
                  {post.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-8"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-burgundy text-parchment px-6 py-3 rounded-lg font-semibold hover:bg-burgundy/90 transition-colors"
          >
            <Instagram size={20} />
            Follow @caferepertwahr
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default SocialFeed

