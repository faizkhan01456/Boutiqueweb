import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { Menu, X, ChevronRight, ShoppingBag, Heart, User, Search, Star } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Refs for parallax effects
  const heroRef = useRef(null);
  const collectionRef = useRef(null);
  const heroImageRef = useRef(null);
  
  // Scroll animations
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  // Smooth spring animation
  const smoothScale = useSpring(heroScale, { stiffness: 100, damping: 30 });

  // Navbar background change on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Smooth scroll function
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };
  
  // Navigation links
  const navLinks = ['Home', 'Collections', 'Story', 'Contact'];
  
  // Featured products with NEW images
  const featuredProducts = [
    { 
      name: 'Blue Pichwai Kurti', 
      price: '₹1,295', 
      status: 'Sold out', 
      img: 'https://i.pinimg.com/736x/df/f6/ad/dff6adaa16013d31e9213413fe9ebbc9.jpg',
      rating: 4.5,
      reviews: 128
    },
    { 
      name: 'Green Handloom Kurti', 
      price: '₹1,295', 
      status: 'Sold out', 
      img: 'https://i.pinimg.com/736x/6b/da/66/6bda6669c47682bc0741ef671fe598f0.jpg',
      rating: 4.8,
      reviews: 96
    },
    { 
      name: 'Monochrome Bloom Kurti', 
      price: '₹1,295', 
      status: 'Sold out', 
      img: 'https://i.pinimg.com/736x/9f/0b/3c/9f0b3c5eb87218ab8e114cfc955429fc.jpg',
      rating: 4.3,
      reviews: 67
    },
    { 
      name: 'Bagru & Black Kites', 
      price: '₹2,795', 
      status: 'Sold out', 
      img: 'https://i.pinimg.com/736x/0c/33/ee/0c33ee5c0e865faf8565addfc3677623.jpg',
      rating: 4.9,
      reviews: 203
    },
    { 
      name: 'Ikkat A-Line', 
      price: '₹1,595', 
      status: 'Available', 
      img: 'https://i.pinimg.com/736x/a5/b8/55/a5b855d1e54d5d7075d2a5801f70c852.jpg',
      rating: 4.6,
      reviews: 89
    },
    { 
      name: 'Black Linen', 
      price: '₹1,895', 
      status: 'Sold out', 
      img: 'https://i.pinimg.com/736x/66/f7/5f/66f75fefdd2bdc3563a4c69fe54a84f3.jpg',
      rating: 4.7,
      reviews: 156
    },
    { 
      name: 'Light Blue Woven', 
      price: '₹1,195', 
      status: 'Available', 
      img: 'https://i.pinimg.com/736x/45/05/c8/4505c874daa7de99943eab623802bd17.jpg',
      rating: 4.4,
      reviews: 45
    },
    { 
      name: 'Soft Cotton', 
      price: '₹1,295', 
      status: 'Sold out', 
      img: 'https://i.pinimg.com/736x/5c/df/13/5cdf13d30963d9baae48b4f269b1cafe.jpg',
      rating: 4.8,
      reviews: 178
    },
  ];

  // New collection images
  const newArrivals = [
    {
      name: 'Silk Patola Saree',
      price: '₹4,995',
      img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=500',
      tag: 'New'
    },
    {
      name: 'Bandhani Dupatta',
      price: '₹1,895',
      img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=500',
      tag: 'New'
    },
    {
      name: 'Mirror Work Lehenga',
      price: '₹8,995',
      img: 'https://i.pinimg.com/1200x/e2/2a/82/e22a82bdb8257e386b699f233c4d3db5.jpg',
      tag: 'New'
    },
    {
      name: 'Cotton Silk Kurta',
      price: '₹2,495',
      img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=500',
      tag: 'New'
    }
  ];

  // Blog posts with NEW images
  const blogPosts = [
    { 
      title: 'Traditional Weaves of Rajasthan', 
      excerpt: 'Discover the rich heritage of Bandhani, Leheriya, and other traditional prints...', 
      img: 'https://pearlwebsitecdn-prod-d8bgbfaqbgcghcfw.a01.azurefd.net/drupal-files/inline-images/Rajasthani%20Traditional%20Dress%20Female%20Ghagra%2C%20Choli%20and%20Odhni_0.jpg',
      date: 'March 15, 2026',
      author: 'Priya Sharma'
    },
    { 
      title: 'Styling Your Kurti for Office', 
      excerpt: '5 modern ways to wear traditional kurtis to work and stand out...', 
      img: 'https://i.pinimg.com/1200x/02/2f/ec/022fec66a1494eda70fd78d4ab8372d5.jpg',
      date: 'March 10, 2026',
      author: 'Anjali Mehta'
    },
    { 
      title: 'Sustainable Fashion: The Future', 
      excerpt: 'How handloom and ethical fashion are shaping the industry...', 
      img: 'https://www.ualberta.ca/en/newtrail/media-library-new/2020/sustainable_fashion_main_1000.jpg',
      date: 'March 5, 2026',
      author: 'Neha Gupta'
    },
  ];

  // Animation variants
  const fadeInUp = {
    initial: { y: 60, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const floatingAnimation = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <div className="bg-[#faf7f2] font-sans text-gray-800 overflow-x-hidden">
      
      {/* ===== FIXED NAVBAR WITH MOBILE SUPPORT ===== */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            
            {/* Logo */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer z-50"
              onClick={() => scrollToSection('home')}
            >
              <h1 className={`text-2xl md:text-3xl font-serif tracking-wider transition-colors duration-300 ${
                isScrolled || isMenuOpen ? 'text-gray-800' : 'text-white'
              }`}>
                azzunique
              </h1>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link, index) => (
                <motion.button
                  key={index}
                  onClick={() => scrollToSection(link.toLowerCase())}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`uppercase text-xs tracking-widest font-medium transition-colors ${
                    isScrolled ? 'text-gray-600 hover:text-gray-900' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link}
                </motion.button>
              ))}
              
              {/* Icons */}
              <div className="flex items-center space-x-4 ml-4">
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <Search className={`w-5 h-5 ${isScrolled ? 'text-gray-600' : 'text-white'}`} />
                </motion.button>
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <Heart className={`w-5 h-5 ${isScrolled ? 'text-gray-600' : 'text-white'}`} />
                </motion.button>
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <User className={`w-5 h-5 ${isScrolled ? 'text-gray-600' : 'text-white'}`} />
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden z-[100] p-2 rounded-lg ${
                isScrolled || isMenuOpen ? 'text-gray-800' : 'text-white'
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ background: isMenuOpen ? '#f3f4f6' : 'transparent' }}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div 
            className="fixed inset-0 bg-white md:hidden"
            style={{ 
              top: 0, 
              left: 0, 
              right: 0, 
              bottom: 0,
              zIndex: 90,
              overflowY: 'auto'
            }}
          >
            <div className="min-h-screen flex flex-col">
              {/* Mobile Menu Header with Logo and Close Button */}
              <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200">
                <h2 className="text-2xl font-serif text-gray-800">azzunique</h2>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={24} className="text-gray-600" />
                </button>
              </div>

              {/* Menu Content */}
              <div className="flex-1 px-6 py-4">
                {/* Menu Links */}
                <div className="space-y-2">
                  {navLinks.map((link, index) => (
                    <button
                      key={index}
                      onClick={() => scrollToSection(link.toLowerCase())}
                      className="w-full text-left py-4 px-2 text-2xl font-serif border-b border-gray-200 hover:bg-gray-50 transition-colors flex items-center justify-between group"
                    >
                      <span>{link}</span>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>

                {/* Icons Section */}
                <div className="mt-8">
                  <h3 className="text-sm font-medium text-gray-500 mb-4">Account</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <button className="flex flex-col items-center py-4 hover:bg-gray-50 rounded-lg transition-colors">
                      <Search size={24} className="text-gray-700" />
                      <span className="text-xs mt-1 text-gray-600">Search</span>
                    </button>
                    <button className="flex flex-col items-center py-4 hover:bg-gray-50 rounded-lg transition-colors">
                      <Heart size={24} className="text-gray-700" />
                      <span className="text-xs mt-1 text-gray-600">Wishlist</span>
                    </button>
                    <button className="flex flex-col items-center py-4 hover:bg-gray-50 rounded-lg transition-colors">
                      <User size={24} className="text-gray-700" />
                      <span className="text-xs mt-1 text-gray-600">Profile</span>
                    </button>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="mt-8">
                  <h3 className="text-sm font-medium text-gray-500 mb-4">Contact</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <p className="text-gray-600 text-sm">hello@azzunique.com</p>
                    <p className="text-gray-600 text-sm">+91 7412066477</p>
                    <p className="text-gray-600 text-sm">Mumbai, India</p>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-8">
                  <h3 className="text-sm font-medium text-gray-500 mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    {['Instagram', 'Facebook', 'Pinterest'].map((social, i) => (
                      <button 
                        key={i} 
                        className="flex-1 py-2 px-3 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                      >
                        {social}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Note */}
              <div className="px-6 py-4 border-t border-gray-200">
                <p className="text-center text-xs text-gray-400">
                  © 2026 azzunique BOUTIQUE
                </p>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* ===== HERO SECTION WITH PARALLAX ===== */}
      {/* MOBILE MOVEMENT REMOVED - Image and content are now static */}
      <section ref={heroRef} id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image Container */}
        <div className="absolute inset-0 w-full h-full">
          <motion.div
            ref={heroImageRef}
            style={{ 
              scale: smoothScale, 
              y: heroY,
            }}
            className="w-full h-full"
          >
            <img 
              src="https://i.pinimg.com/736x/5f/4c/b1/5f4cb1837c7eca4b5c724a54a9109737.jpg" 
              className="w-full h-full object-cover" 
              alt="Boutique Banner" 
            />
          </motion.div>
        </div>
        
        {/* Floating decorative elements - static now */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#C7F36B]/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
        
        {/* Static Content - No movement */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ opacity: heroOpacity }}
          className="relative text-center text-white z-10 px-4 max-w-5xl"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-block px-4 py-1 border border-white/30 rounded-full text-xs tracking-widest mb-6"
          >
            CELEBRATING TRADITION
          </motion.span>
          
          <motion.h2 
            animate={floatingAnimation}
            className="text-5xl md:text-8xl font-serif mb-6 leading-tight"
          >
            For the <br />Festivities
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-90"
          >
            Exquisite handpicked collections for every celebration, crafted with love and tradition
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('collections')}
              className="bg-white text-gray-900 px-10 py-4 rounded-full uppercase tracking-widest text-sm font-medium hover:bg-gray-100 transition shadow-2xl flex items-center justify-center gap-2"
            >
              Explore Collection <ChevronRight className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('story')}
              className="border-2 border-white text-white px-10 py-4 rounded-full uppercase tracking-widest text-sm font-medium hover:bg-white hover:text-gray-900 transition"
            >
              Our Story
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

      {/* ===== NEW ARRIVALS SECTION ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-12"
        >
          <motion.span variants={fadeInUp} className="text-[#4a5d4e] text-sm tracking-widest uppercase">
            Fresh Arrivals
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif mt-2">
            New Collection
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[3/4]">
                <img 
                  src={item.img} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <span className="absolute top-4 left-4 bg-[#4a5d4e] text-white text-xs px-3 py-1 rounded-full">
                  {item.tag}
                </span>
                <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                  <ShoppingBag className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-4 text-center">
                <h3 className="font-medium">{item.name}</h3>
                <p className="text-[#4a5d4e] font-semibold mt-1">{item.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== FEATURED COLLECTIONS ===== */}
      <section id="collections" ref={collectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-12"
          >
            <motion.span variants={fadeInUp} className="text-[#4a5d4e] text-sm tracking-widest uppercase">
              Best Sellers
            </motion.span>
            <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif mt-2">
              Featured Collection
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Discover our carefully curated selection of ethnic wear, perfect for your special moments
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-[3/4]">
                  <img 
                    src={product.img} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                  <span className={`absolute top-4 right-4 text-xs px-3 py-1 rounded-full ${
                    product.status === 'Available' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-800 text-white'
                  }`}>
                    {product.status}
                  </span>
                  
                  {/* Rating Badge */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span>{product.rating}</span>
                    <span className="text-gray-400">({product.reviews})</span>
                  </div>
                </div>
                
                <div className="mt-4">
                  <h3 className="font-medium text-center">{product.name}</h3>
                  <p className="text-[#4a5d4e] font-semibold text-center mt-1">{product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BRAND STORY SECTION ===== */}
      <section id="story" className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://i.pinimg.com/1200x/35/f4/a6/35f4a6024412fbeaa8d11e6464b154f8.jpg"
            className="w-full h-full object-cover"
            alt="Background"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto text-center text-white"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-8">The azzunique Story</h2>
          <p className="text-lg md:text-xl leading-relaxed mb-12 opacity-90">
            "Passion is Energy. Feel the power that comes from doing what excites you." 
            This energy drives us to blend traditional craftsmanship with modern aesthetics. 
            Every piece in our collection tells a story of heritage, artistry, and timeless elegance.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '10+', label: 'Years of Excellence' },
              { number: '5000+', label: 'Happy Customers' },
              { number: '100+', label: 'Artisan Partners' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: index * 0.2, type: "spring" }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-[#C7F36B] mb-2">{stat.number}</div>
                <div className="text-sm uppercase tracking-widest opacity-80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== BLOG SECTION ===== */}
      <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-12"
        >
          <motion.span variants={fadeInUp} className="text-[#4a5d4e] text-sm tracking-widest uppercase">
            Our Journal
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-3xl md:text-4xl font-serif mt-2">
            Latest from Blog
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
            >
              <div className="overflow-hidden h-64">
                <img 
                  src={post.img}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.author}</span>
                </div>
                <h3 className="text-xl font-serif mb-3 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                <button className="text-[#4a5d4e] font-medium flex items-center gap-2 hover:gap-3 transition-all">
                  Read More <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ===== NEWSLETTER SECTION ===== */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#4a5d4e]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring" }}
          className="max-w-3xl mx-auto text-center text-white"
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-4">Join the azzunique Family</h2>
          <p className="text-lg opacity-90 mb-8">
            Subscribe to receive updates on new collections and exclusive offers
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-white transition-colors"
            />
            <button className="bg-white text-[#4a5d4e] px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </motion.div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer id="contact" className="bg-[#2c3a2e] text-[#fdf8f1] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-serif mb-4"> AZZUNIQUE</h3>
              <p className="text-sm opacity-80 leading-relaxed">
                Celebrating the art of traditional craftsmanship with a modern touch.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-medium mb-4 uppercase text-xs tracking-widest">Quick Links</h4>
              <ul className="space-y-2 text-sm opacity-80">
                {['Home', 'Collections', 'Story', 'Blog'].map((item, index) => (
                  <li key={index}>
                    <button 
                      onClick={() => scrollToSection(item.toLowerCase())}
                      className="hover:opacity-100 transition-opacity"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Connect */}
            <div>
              <h4 className="font-medium mb-4 uppercase text-xs tracking-widest">Connect</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>Instagram</li>
                <li>Facebook</li>
                <li>Pinterest</li>
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h4 className="font-medium mb-4 uppercase text-xs tracking-widest">Contact</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>hello@azzunique.com</li>
                <li>+91 7412066477</li>
                <li>Mumbai, India</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-[#fdf8f1]/20 text-center text-xs opacity-60">
            <p>© 2026 azzunique BOUTIQUE. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;