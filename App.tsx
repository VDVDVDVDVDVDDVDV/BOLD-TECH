import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import ContactPopup from './components/ContactPopup';
import { ArrowUp, Headphones } from 'lucide-react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [showContactPopup, setShowContactPopup] = useState(false);
  const [popupType, setPopupType] = useState<'project' | 'demo' | 'general'>('general');

  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.hash) {
        e.preventDefault();
        const element = document.querySelector(target.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    // Show scroll to top button
    const handleScrollPosition = () => {
      setShowScrollTop(window.scrollY > 1000);
    };

    // Premium cursor tracking
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener('click', handleScroll);
    window.addEventListener('scroll', handleScrollPosition);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      document.removeEventListener('click', handleScroll);
      window.removeEventListener('scroll', handleScrollPosition);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen bg-obsidian overflow-x-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Premium progress indicator */}
      <motion.div
        className="fixed left-0 top-0 bottom-0 w-1 z-50 hidden lg:block"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="relative h-full bg-gray-900/50">
          <motion.div
            className="absolute top-0 left-0 right-0 bg-gradient-to-b from-cyber-green via-electric-blue to-neon-purple"
            style={{
              height: `${Math.min((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100, 100)}%`
            }}
          />
        </div>
      </motion.div>

      {/* Premium cursor follower */}
      <motion.div
        className="fixed w-6 h-6 border border-cyber-green/30 rounded-full pointer-events-none z-50 hidden lg:block mix-blend-difference"
        animate={{
          x: cursorPosition.x - 12,
          y: cursorPosition.y - 12,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />

      {/* Premium floating action buttons */}
      <div className="fixed bottom-8 right-8 z-40 flex flex-col space-y-4">
        {/* Enterprise support */}
        <motion.button
          onClick={() => {
            setPopupType('general');
            setShowContactPopup(true);
          }}
          className="w-14 h-14 glass-strong border-glass-border rounded-full shadow-xl flex items-center justify-center group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.8 }}
        >
          <Headphones className="text-electric-blue group-hover:text-cyber-green transition-colors" size={20} />
          <motion.div
            className="absolute -left-32 bg-glass-white backdrop-blur-md px-3 py-1 rounded-lg border border-glass-border text-sm text-platinum whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
          >
            24/7 Enterprise Support
          </motion.div>
        </motion.button>

        {/* Scroll to top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              className="w-14 h-14 bg-gradient-to-r from-cyber-green to-electric-blue rounded-full shadow-xl flex items-center justify-center"
              whileHover={{ 
                scale: 1.1,
                boxShadow: "0 20px 40px rgba(0, 255, 136, 0.3)"
              }}
              whileTap={{ scale: 0.9 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 50 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowUp className="text-obsidian" size={20} />
              </motion.div>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Main Content */}
      <main>
        <HeroSection onOpenContactPopup={(type) => {
          setPopupType(type);
          setShowContactPopup(true);
        }} />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection onOpenContactPopup={(type) => {
          setPopupType(type);
          setShowContactPopup(true);
        }} />
        <ContactSection />
      </main>

      {/* Global Contact Popup */}
      <ContactPopup
        isOpen={showContactPopup}
        onClose={() => setShowContactPopup(false)}
        type={popupType}
      />

      {/* Premium ambient background effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute top-0 left-0 w-full h-full"
          animate={{
            background: [
              "radial-gradient(circle at 10% 20%, rgba(0, 255, 136, 0.02) 0%, transparent 50%)",
              "radial-gradient(circle at 90% 80%, rgba(0, 102, 255, 0.02) 0%, transparent 50%)",
              "radial-gradient(circle at 50% 50%, rgba(204, 0, 255, 0.02) 0%, transparent 50%)"
            ]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Enterprise loading state overlay (optional) */}
      <motion.div
        className="fixed inset-0 bg-obsidian z-[100] flex items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{ pointerEvents: 'none' }}
        onAnimationComplete={() => {
          const element = document.querySelector('.loading-overlay') as HTMLElement;
          if (element) element.style.display = 'none';
        }}
      >
        <div className="loading-overlay text-center">
          <motion.div
            className="w-16 h-16 rounded-full border-2 border-gray-800 border-t-cyber-green mx-auto mb-6"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <motion.h3
            className="text-xl text-platinum font-mono tracking-wider"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
           BOLD TECH
          </motion.h3>
        </div>
      </motion.div>
    </div>
  );
}