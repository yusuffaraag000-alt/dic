import { motion, useScroll, useTransform } from 'motion/react';
import { ShoppingBag, Menu, Search, User } from 'lucide-react';
import { useState, useRef } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const products = [
    {
      id: 1,
      name: 'Urban Jacket',
      price: '$189',
      image: 'https://images.unsplash.com/photo-1766056278945-069f29d43d15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBibGFjayUyMGphY2tldCUyMG1lbnN3ZWFyfGVufDF8fHx8MTc2OTk0NDg5MHww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      name: 'Statement Piece',
      price: '$149',
      image: 'https://images.unsplash.com/photo-1767204658690-6e7a9485f3aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBtb2Rlcm58ZW58MXx8fHwxNzY5OTQ0ODkxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      name: 'Minimal Black',
      price: '$129',
      image: 'https://images.unsplash.com/photo-1629990994849-4ac434b2a758?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYmxhY2slMjBjbG90aGluZyUyMGFwcGFyZWx8ZW58MXx8fHwxNzY5OTQ0ODg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 4,
      name: 'Street Style',
      price: '$169',
      image: 'https://images.unsplash.com/photo-1576790807856-b9205fb5703f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXR3ZWFyJTIwdXJiYW4lMjBmYXNoaW9uJTIwbW9kZWx8ZW58MXx8fHwxNzY5OTQ0ODkxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-red-900/30"
        style={{ perspective: '1000px' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand Name with 3D Animation */}
            <motion.div 
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              style={{ perspective: '1000px' }}
            >
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-3xl font-bold tracking-wider"
                style={{ 
                  transformStyle: 'preserve-3d',
                }}
              >
                <motion.span
                  className="inline-block text-red-600"
                  animate={{ 
                    rotateY: [0, 360],
                    textShadow: [
                      '0 0 10px rgba(220, 38, 38, 0.5)',
                      '0 0 30px rgba(220, 38, 38, 1)',
                      '0 0 10px rgba(220, 38, 38, 0.5)',
                    ]
                  }}
                  transition={{ 
                    rotateY: { duration: 4, repeat: Infinity, ease: 'linear' },
                    textShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                  }}
                  style={{ 
                    display: 'inline-block',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  d
                </motion.span>
                <motion.span
                  className="inline-block"
                  animate={{ 
                    color: ['#ffffff', '#dc2626', '#ffffff'],
                    z: [0, 50, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  style={{ 
                    display: 'inline-block',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  i
                </motion.span>
                <motion.span
                  className="inline-block text-red-600"
                  animate={{ 
                    rotateY: [360, 0],
                    textShadow: [
                      '0 0 10px rgba(220, 38, 38, 0.5)',
                      '0 0 30px rgba(220, 38, 38, 1)',
                      '0 0 10px rgba(220, 38, 38, 0.5)',
                    ]
                  }}
                  transition={{ 
                    rotateY: { duration: 4, repeat: Infinity, ease: 'linear' },
                    textShadow: { duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }
                  }}
                  style={{ 
                    display: 'inline-block',
                    transformStyle: 'preserve-3d'
                  }}
                >
                  c
                </motion.span>
              </motion.span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <motion.a 
                href="#" 
                className="hover:text-red-600 transition-colors"
                whileHover={{ 
                  y: -2,
                  rotateX: -10,
                  scale: 1.05
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                New Arrivals
              </motion.a>
              <motion.a 
                href="#" 
                className="hover:text-red-600 transition-colors"
                whileHover={{ 
                  y: -2,
                  rotateX: -10,
                  scale: 1.05
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                Collections
              </motion.a>
              <motion.a 
                href="#" 
                className="hover:text-red-600 transition-colors"
                whileHover={{ 
                  y: -2,
                  rotateX: -10,
                  scale: 1.05
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                About
              </motion.a>
            </div>

            {/* Icons with 3D hover */}
            <div className="flex items-center space-x-4" style={{ perspective: '1000px' }}>
              <motion.button 
                whileHover={{ 
                  scale: 1.2,
                  rotateY: 180,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="p-2 hover:text-red-600 transition-colors"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <Search className="w-5 h-5" />
              </motion.button>
              <motion.button 
                whileHover={{ 
                  scale: 1.2,
                  rotateY: 180,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="p-2 hover:text-red-600 transition-colors"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <User className="w-5 h-5" />
              </motion.button>
              <motion.button 
                whileHover={{ 
                  scale: 1.2,
                  rotateY: 180,
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="p-2 hover:text-red-600 transition-colors"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <ShoppingBag className="w-5 h-5" />
              </motion.button>
              <button 
                className="md:hidden p-2"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-red-900/30"
          >
            <div className="px-4 py-4 space-y-3">
              <a href="#" className="block hover:text-red-600 transition-colors">New Arrivals</a>
              <a href="#" className="block hover:text-red-600 transition-colors">Collections</a>
              <a href="#" className="block hover:text-red-600 transition-colors">About</a>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section with Parallax 3D */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Image with Parallax */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
          <motion.img
            style={{ y, scale: 1.2 }}
            src="https://images.unsplash.com/photo-1642400997435-f4b7c0f68ce9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHJlZCUyMHN0cmVldHdlYXIlMjBmYXNoaW9ufGVufDF8fHx8MTc2OTk0NDg4N3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Fashion"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Hero Content with 3D Layers */}
        <motion.div 
          style={{ opacity, perspective: '1000px' }} 
          className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left"
        >
          <motion.div
            initial={{ opacity: 0, z: -100 }}
            animate={{ opacity: 1, z: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.h1 
              className="text-6xl md:text-8xl mb-6"
              initial={{ opacity: 0, x: -50, rotateY: -30 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              style={{ 
                transformStyle: 'preserve-3d',
              }}
            >
              <motion.span 
                className="block"
                style={{ transform: 'translateZ(50px)' }}
              >
                Define
              </motion.span>
              <motion.span 
                className="block text-red-600"
                style={{ transform: 'translateZ(100px)' }}
                animate={{
                  textShadow: [
                    '0 0 20px rgba(220, 38, 38, 0.5)',
                    '0 0 40px rgba(220, 38, 38, 1)',
                    '0 0 20px rgba(220, 38, 38, 0.5)',
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Your Style
              </motion.span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 mb-8 max-w-xl"
              initial={{ opacity: 0, z: -50 }}
              animate={{ opacity: 1, z: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              style={{ 
                transformStyle: 'preserve-3d',
                transform: 'translateZ(30px)'
              }}
            >
              Embrace the bold. Explore our latest collection of urban fashion.
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20, z: -50 }}
              animate={{ opacity: 1, y: 0, z: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              whileHover={{ 
                scale: 1.05,
                rotateX: -5,
                rotateY: 5,
                z: 50
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg transition-colors shadow-2xl"
              style={{ 
                transformStyle: 'preserve-3d',
                boxShadow: '0 25px 50px -12px rgba(220, 38, 38, 0.5)'
              }}
            >
              Shop Now
            </motion.button>
          </motion.div>
        </motion.div>

        {/* 3D Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ 
            y: [0, 10, 0],
            rotateX: [0, 10, 0]
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ 
            transformStyle: 'preserve-3d',
            perspective: '1000px'
          }}
        >
          <div className="w-6 h-10 border-2 border-red-600 rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-red-600 rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Products with 3D Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
            style={{ perspective: '1000px' }}
          >
            <motion.h2 
              className="text-4xl md:text-5xl mb-4"
              initial={{ rotateX: -20, opacity: 0 }}
              whileInView={{ rotateX: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              Featured <span className="text-red-600">Collection</span>
            </motion.h2>
            <p className="text-gray-400 text-lg">Curated pieces for the modern individual</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" style={{ perspective: '2000px' }}>
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50, rotateX: -20 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  y: -20,
                  rotateY: 5,
                  rotateX: 5,
                  z: 50,
                  scale: 1.05
                }}
                className="group cursor-pointer"
                style={{ 
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="relative overflow-hidden bg-zinc-900 mb-4 shadow-2xl" style={{ 
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)'
                }}>
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full aspect-[3/4] object-cover"
                    whileHover={{ scale: 1.2 }}
                    transition={{ duration: 0.4 }}
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-red-600/50 to-transparent flex items-center justify-center"
                    style={{ 
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    <motion.button
                      whileHover={{ 
                        scale: 1.2,
                        rotateX: 10,
                        z: 30
                      }}
                      whileTap={{ scale: 0.95 }}
                      className="bg-white text-black px-6 py-3 shadow-xl"
                      style={{ 
                        transformStyle: 'preserve-3d',
                        transform: 'translateZ(50px)'
                      }}
                    >
                      Quick View
                    </motion.button>
                  </motion.div>
                </div>
                <motion.h3 
                  className="text-xl mb-2 group-hover:text-red-600 transition-colors"
                  style={{ transform: 'translateZ(20px)' }}
                >
                  {product.name}
                </motion.h3>
                <motion.p 
                  className="text-red-600 text-lg"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  {product.price}
                </motion.p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Floating Banner Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden" style={{ perspective: '1500px' }}>
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/50 to-black/50 z-10" />
        <motion.img
          initial={{ scale: 1, rotateY: 0 }}
          whileInView={{ scale: 1.1, rotateY: 5 }}
          viewport={{ once: true }}
          transition={{ duration: 2 }}
          src="https://images.unsplash.com/photo-1765009433753-c7462637d21f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwY2xvdGhpbmclMjBzdG9yZSUyMGludGVyaW9yfGVufDF8fHx8MTc2OTkyNTc2Mnww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Store"
          className="w-full h-full object-cover"
          style={{ transformStyle: 'preserve-3d' }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8, z: -100 }}
          whileInView={{ opacity: 1, scale: 1, z: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative z-20 text-center"
          style={{ 
            transformStyle: 'preserve-3d',
            perspective: '1000px'
          }}
        >
          <motion.h2 
            className="text-5xl md:text-6xl mb-4"
            animate={{
              rotateY: [-2, 2, -2]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            Join the <span className="text-red-600">Movement</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-300 mb-6"
            style={{ transform: 'translateZ(30px)' }}
          >
            Sign up for exclusive access
          </motion.p>
          <motion.button
            whileHover={{ 
              scale: 1.1,
              rotateX: -10,
              rotateY: 10,
              z: 50
            }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-black px-8 py-4 text-lg hover:bg-red-600 hover:text-white transition-colors"
            style={{ 
              transformStyle: 'preserve-3d',
              transform: 'translateZ(50px)',
              boxShadow: '0 25px 50px -12px rgba(255, 255, 255, 0.3)'
            }}
          >
            Get Started
          </motion.button>
        </motion.div>
      </section>

      {/* Footer with 3D hover effects */}
      <footer className="bg-black border-t border-red-900/30 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8" style={{ perspective: '1500px' }}>
            <motion.div
              whileHover={{ rotateY: 5, z: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <h3 className="text-2xl mb-4 text-red-600">dic</h3>
              <p className="text-gray-400">Redefining urban fashion</p>
            </motion.div>
            <motion.div
              whileHover={{ rotateY: 5, z: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <h4 className="mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-red-600 transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Men</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Women</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Accessories</a></li>
              </ul>
            </motion.div>
            <motion.div
              whileHover={{ rotateY: 5, z: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <h4 className="mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-red-600 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Shipping</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">FAQ</a></li>
              </ul>
            </motion.div>
            <motion.div
              whileHover={{ rotateY: 5, z: 20 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <h4 className="mb-4">Follow Us</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-red-600 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">Facebook</a></li>
                <li><a href="#" className="hover:text-red-600 transition-colors">TikTok</a></li>
              </ul>
            </motion.div>
          </div>
          <div className="border-t border-red-900/30 pt-8 text-center text-gray-400">
            <p>&copy; 2026 dic. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
