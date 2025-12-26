import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const reviews = [
    {
      name: 'Priya Sharma',
      rating: 5,
      text: 'Amazing ambience, best place for family hangout. The food is delicious and the service is excellent!',
    },
    {
      name: 'Rahul Verma',
      rating: 5,
      text: 'Perfect blend of art and cuisine. The live performances add such a unique touch to the dining experience.',
    },
    {
      name: 'Anjali Patel',
      rating: 5,
      text: 'Love the bookstore section! I can enjoy a good book while sipping on their amazing coffee.',
    },
    {
      name: 'Vikram Singh',
      rating: 5,
      text: 'The Veg Lasagna is a must-try! The atmosphere is so cozy and welcoming. Highly recommended!',
    },
  ]

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length)
  }

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length)
  }

  return (
    <section className="py-20 bg-burgundy text-parchment">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
            What Our Guests Say
          </h2>
          <p className="text-parchment/80 text-lg">
            Real experiences from our community
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-parchment/10 backdrop-blur-sm rounded-lg p-8 md:p-12 text-center"
            >
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-lg md:text-xl mb-6 text-parchment/90 italic">
                "{reviews[currentIndex].text}"
              </p>
              <p className="text-parchment/80 font-semibold">
                — {reviews[currentIndex].name}
              </p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prevReview}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-parchment/20 hover:bg-parchment/30 rounded-full p-2 transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextReview}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-parchment/20 hover:bg-parchment/30 rounded-full p-2 transition-colors"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-parchment w-8'
                  : 'bg-parchment/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews

