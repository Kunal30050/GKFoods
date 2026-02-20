import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import ProductCard from '../components/ProductCard';
import { featuredProducts } from '../data/products';

const { FiArrowRight, FiStar, FiTruck, FiShield, FiHeart } = FiIcons;

const HomePage = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 pattern-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-serif leading-tight">
                Authentic Upwas & Snack Foods
                <span className="block text-amber-200">Delivered Fresh!</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-amber-100">
                Experience the traditional taste of homemade Indian snacks and fasting foods, 
                crafted with love and delivered to your doorstep.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/menu"
                  className="btn-traditional text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center"
                >
                  Order Now <SafeIcon icon={FiArrowRight} className="ml-2" />
                </Link>
                <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-orange-600 transition-all">
                  View Menu
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="/images/fastcombine.png"
                alt="Traditional Indian Snacks"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              />
              <div className="absolute -top-4 -right-4 bg-white text-orange-600 px-4 py-2 rounded-full shadow-lg">
                <div className="flex items-center space-x-1">
                  <SafeIcon icon={FiStar} className="text-yellow-500" />
                  <span className="font-bold">4.9</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div variants={fadeInUp} className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <SafeIcon icon={FiHeart} className="text-orange-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Made with Love</h3>
              <p className="text-gray-600">Every item is prepared with traditional recipes and the finest ingredients, just like homemade.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <SafeIcon icon={FiTruck} className="text-orange-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Fresh Delivery</h3>
              <p className="text-gray-600">Fast and reliable delivery ensuring your food reaches you fresh and in perfect condition.</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="text-center p-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <SafeIcon icon={FiShield} className="text-orange-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Quality Assured</h3>
              <p className="text-gray-600">We maintain the highest standards of quality and hygiene in all our food preparation processes.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-serif">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our most popular traditional snacks and upwas foods, loved by customers across the region.
            </p>
          </motion.div>

          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featuredProducts.map((product) => (
              <motion.div key={product.id} variants={fadeInUp}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="btn-traditional text-white px-8 py-4 rounded-full font-semibold text-lg inline-flex items-center"
            >
              View All Products <SafeIcon icon={FiArrowRight} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-serif">
              What Our Customers Say
            </h2>
          </motion.div>

          <motion.div 
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                name: "Kalyani Vedpathak",
                text: "The chakli reminds me of my grandmother's cooking. Absolutely authentic taste!",
                rating: 5
              },
              {
                name: "Kunal Vedpathak",
                text: "Perfect upwas food during fasting days. Fresh, tasty, and delivered on time.",
                rating: 5
              },
              {
                name: "Hemant Potdar",
                text: "Best traditional snacks in the city. The quality is consistently excellent.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div key={index} variants={fadeInUp} className="bg-orange-50 p-6 rounded-xl card-shadow">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <SafeIcon key={i} icon={FiStar} className="text-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="font-semibold text-gray-800">- {testimonial.name}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;