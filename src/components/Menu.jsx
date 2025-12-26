import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

function Menu() {
  const categories = [
    {
      name: 'Appetizers',
      items: [
        { name: 'Bruschetta Trio', price: 250, description: 'Three varieties of classic Italian bruschetta' },
        { name: 'Spinach & Artichoke Dip', price: 280, description: 'Creamy dip served with crispy bread' },
        { name: 'Caesar Salad', price: 220, description: 'Fresh romaine with house-made dressing' },
      ],
    },
    {
      name: 'Main Course',
      items: [
        { name: 'Veg Lasagna', price: 450, mustTry: true, description: 'Layers of pasta, vegetables, and cheese' },
        { name: 'Margherita Pizza', price: 380, description: 'Classic Italian pizza with fresh basil' },
        { name: 'Pasta Carbonara', price: 420, description: 'Creamy pasta with pancetta and parmesan' },
        { name: 'Grilled Vegetable Platter', price: 350, description: 'Seasonal vegetables with herb butter' },
      ],
    },
    {
      name: 'Desserts',
      items: [
        { name: 'Tiramisu', price: 280, description: 'Classic Italian dessert' },
        { name: 'Chocolate Lava Cake', price: 320, description: 'Warm chocolate cake with vanilla ice cream' },
        { name: 'Cheesecake', price: 300, description: 'New York style with berry compote' },
      ],
    },
    {
      name: 'Beverages',
      items: [
        { name: 'Cappuccino', price: 180, description: 'Espresso with steamed milk foam' },
        { name: 'Fresh Lemonade', price: 150, description: 'House-made with fresh lemons' },
        { name: 'Iced Tea', price: 160, description: 'Refreshing iced tea with mint' },
        { name: 'Hot Chocolate', price: 200, description: 'Rich and creamy hot chocolate' },
      ],
    },
  ]

  return (
    <section id="menu" className="py-20 bg-parchment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-burgundy mb-4">
            Our Menu
          </h2>
          <p className="text-charcoal/70 text-lg">
            Price Range: ₹200 - ₹600
          </p>
        </motion.div>

        <div className="space-y-16">
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-3xl font-serif font-semibold text-burgundy mb-8 border-b-2 border-burgundy/20 pb-2">
                {category.name}
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: itemIndex * 0.05 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className={`bg-white rounded-lg shadow-md p-6 ${
                      item.mustTry ? 'ring-2 ring-burgundy' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-xl font-semibold text-charcoal">
                        {item.name}
                      </h4>
                      {item.mustTry && (
                        <div className="flex items-center gap-1 bg-burgundy text-parchment px-2 py-1 rounded text-xs font-semibold">
                          <Star size={12} fill="currentColor" />
                          Must Try
                        </div>
                      )}
                    </div>
                    <p className="text-charcoal/70 text-sm mb-3">
                      {item.description}
                    </p>
                    <p className="text-burgundy font-bold text-lg">
                      ₹{item.price}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu

