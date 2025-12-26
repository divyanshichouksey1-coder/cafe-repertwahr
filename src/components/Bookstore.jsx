import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'

function Bookstore() {
  const currentReads = [
    {
      title: 'The Midnight Library',
      author: 'Matt Haig',
      cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&q=80',
    },
    {
      title: 'The Seven Husbands of Evelyn Hugo',
      author: 'Taylor Jenkins Reid',
      cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&q=80',
    },
    {
      title: 'Klara and the Sun',
      author: 'Kazuo Ishiguro',
      cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
    },
    {
      title: 'The Song of Achilles',
      author: 'Madeline Miller',
      cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&q=80',
    },
  ]

  return (
    <section id="bookstore" className="py-20 bg-charcoal text-parchment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <BookOpen className="text-burgundy" size={48} />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            Current Reads
          </h2>
          <p className="text-parchment/80 text-lg">
            Browse our curated collection of books available at the cafe
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {currentReads.map((book, index) => (
            <motion.div
              key={book.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-burgundy/20 rounded-lg overflow-hidden shadow-lg"
            >
              <div className="aspect-[2/3] overflow-hidden">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif font-semibold text-lg mb-1">
                  {book.title}
                </h3>
                <p className="text-parchment/70 text-sm">{book.author}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Bookstore

