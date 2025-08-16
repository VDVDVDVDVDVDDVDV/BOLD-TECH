import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Platform', href: '#home' },
    { name: 'Solutions', href: '#about' },
    { name: 'Products', href: '#services' },
    { name: 'Our Projects', href: '#projects' },
    { name: 'Contact Us', href: '#contact' }
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Glass morphism background */}
      <div className="glass-strong">
        <div className="max-w-8xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center py-6">
            {/* Logo */}
            <motion.div
              className="flex items-center group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="relative">
                <motion.div
                  className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-green to-electric-blue flex items-center justify-center"
                  animate={{
                    boxShadow: scrollY > 100 
                      ? ["0 0 20px rgba(0, 255, 136, 0.3)", "0 0 30px rgba(0, 102, 255, 0.3)"]
                      : ["0 0 10px rgba(0, 255, 136, 0.2)", "0 0 20px rgba(0, 102, 255, 0.2)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                >
                  <span className="text-obsidian font-bold text-xl font-mono">B</span>
                </motion.div>
              </div>
              <div className="ml-4">
                <motion.div className="flex items-baseline">
                  <span className="text-2xl font-bold text-platinum tracking-tight">BOLD</span>
                  <span className="text-2xl font-bold text-cyber-green ml-1 tracking-tight">TECH</span>
                </motion.div>
                <motion.div 
                  className="text-xs text-platinum/60 font-mono tracking-wider"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  ENTERPRISE SOLUTIONS
                </motion.div>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-12">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="relative text-platinum/80 hover:text-platinum transition-colors duration-300 font-medium group"
                  whileHover={{ y: -2 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    delay: index * 0.1 + 0.3,
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                  }}
                >
                  {item.name}
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-green to-electric-blue rounded-full"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>

            {/* CTA Button & Mobile Menu */}
            <div className="flex items-center space-x-6">
              <motion.button
                className="hidden lg:flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyber-green to-electric-blue text-obsidian rounded-xl font-medium hover:shadow-lg transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(0, 255, 136, 0.2)"
                }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 }}
              >
                <span>Get Started</span>
                <ArrowRight size={16} />
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-xl glass border-glass-border"
                onClick={() => setIsOpen(!isOpen)}
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={20} className="text-platinum" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={20} className="text-platinum" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                className="lg:hidden overflow-hidden glass rounded-2xl mb-6 border-glass-border"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <div className="p-6 space-y-6">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      className="block text-platinum hover:text-cyber-green transition-colors duration-300 font-medium"
                      onClick={() => setIsOpen(false)}
                      initial={{ x: -50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ x: 10 }}
                    >
                      {item.name}
                    </motion.a>
                  ))}
                  <motion.button
                    className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-cyber-green to-electric-blue text-obsidian rounded-xl font-medium"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: navItems.length * 0.1 + 0.2 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>Get Started</span>
                    <ArrowRight size={16} />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress indicator */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyber-green to-electric-blue"
          style={{
            width: `${Math.min((scrollY / (document.body.scrollHeight - window.innerHeight)) * 100, 100)}%`
          }}
          transition={{ duration: 0.1 }}
        />
      </div>
    </motion.nav>
  );
}