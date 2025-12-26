import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Plus, Minus, X } from 'lucide-react'

function OnlineOrdering() {
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const menuItems = [
    { id: 1, name: 'Veg Lasagna', price: 450, image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&q=80' },
    { id: 2, name: 'Margherita Pizza', price: 380, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80' },
    { id: 3, name: 'Tiramisu', price: 280, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607a9?w=400&q=80' },
    { id: 4, name: 'Cappuccino', price: 180, image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80' },
  ]

  const addToCart = (item) => {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id)
    if (existingItem) {
      setCart(
        cart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      )
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const updateQuantity = (id, delta) => {
    setCart(
      cart.map((item) => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta
          if (newQuantity <= 0) {
            return null
          }
          return { ...item, quantity: newQuantity }
        }
        return item
      }).filter(Boolean)
    )
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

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
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-burgundy mb-4">
            Order Online
          </h2>
          <p className="text-charcoal/70 text-lg">
            Takeaway & Delivery Available
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-xl font-semibold text-charcoal mb-2">
                  {item.name}
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-burgundy font-bold text-lg">
                    ₹{item.price}
                  </p>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-burgundy text-parchment px-4 py-2 rounded-lg hover:bg-burgundy/90 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Cart Button */}
        {cart.length > 0 && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-8 right-8 bg-burgundy text-parchment p-4 rounded-full shadow-lg hover:bg-burgundy/90 transition-colors z-40"
          >
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-parchment text-burgundy rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </motion.button>
        )}

        {/* Cart Modal */}
        <AnimatePresence>
          {isCartOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsCartOpen(false)}
                className="fixed inset-0 bg-black/50 z-50"
              />
              <motion.div
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 300 }}
                className="fixed right-0 top-0 bottom-0 w-full md:w-96 bg-parchment shadow-2xl z-50 overflow-y-auto"
              >
                <div className="sticky top-0 bg-burgundy text-parchment p-6 flex justify-between items-center">
                  <h2 className="text-2xl font-serif font-bold">Cart</h2>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="hover:bg-burgundy/80 rounded-full p-1"
                  >
                    <X size={24} />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  {cart.length === 0 ? (
                    <p className="text-charcoal/70 text-center py-8">
                      Your cart is empty
                    </p>
                  ) : (
                    <>
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-4 bg-white p-4 rounded-lg"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h3 className="font-semibold text-charcoal">
                              {item.name}
                            </h3>
                            <p className="text-burgundy font-bold">
                              ₹{item.price}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="bg-charcoal/10 p-1 rounded"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="bg-charcoal/10 p-1 rounded"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <X size={20} />
                          </button>
                        </div>
                      ))}
                      <div className="border-t-2 border-charcoal/20 pt-4 mt-4">
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-xl font-semibold text-charcoal">
                            Total:
                          </span>
                          <span className="text-2xl font-bold text-burgundy">
                            ₹{total}
                          </span>
                        </div>
                        <button className="w-full bg-burgundy text-parchment py-3 rounded-lg font-semibold hover:bg-burgundy/90 transition-colors">
                          Proceed to Checkout
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default OnlineOrdering

