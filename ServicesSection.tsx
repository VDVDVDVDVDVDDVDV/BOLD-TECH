import { motion, useScroll, useTransform, useInView } from 'motion/react';
import { useRef } from 'react';
import SplitTextAnimation from './SplitTextAnimation';
import { Monitor, Smartphone, ShoppingCart, Search, Palette, Code2, BarChart3, TrendingUp, Globe, Cpu } from 'lucide-react';

export default function ServicesSection() {
  const containerRef = useRef(null);
  const scrollRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  // Updated services with actual offerings
  const services = [
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Boost your website's visibility on search engines with our comprehensive SEO strategies and techniques.",
      color: "cyber-green",
      gradient: "from-cyber-green to-electric-blue",
      stats: "Improved Rankings"
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Website",
      description: "Complete online store solutions with secure payment gateways, inventory management, and user-friendly interfaces.",
      color: "electric-blue", 
      gradient: "from-electric-blue to-neon-purple",
      stats: "Full-Featured"
    },
    {
      icon: Monitor,
      title: "Landing Page Website",
      description: "High-converting landing pages designed to capture leads and drive conversions for your business campaigns.",
      color: "neon-purple",
      gradient: "from-neon-purple to-cyber-green",
      stats: "High Converting"
    },
    {
      icon: Code2,
      title: "Website Development",
      description: "Custom website development using modern technologies to create fast, responsive, and scalable web solutions.",
      color: "cyber-green",
      gradient: "from-cyber-green via-electric-blue to-neon-purple",
      stats: "Modern Tech Stack"
    },
    {
      icon: Palette,
      title: "Website Designing",
      description: "Creative and professional website designs that reflect your brand identity and provide excellent user experience.",
      color: "electric-blue",
      gradient: "from-electric-blue via-neon-purple to-cyber-green",
      stats: "Brand Focused"
    },
    {
      icon: BarChart3,
      title: "Powered Analytics",
      description: "Advanced web analytics and tracking solutions to monitor performance and gain insights into user behavior.",
      color: "neon-purple",
      gradient: "from-neon-purple via-cyber-green to-electric-blue",
      stats: "Data-Driven"
    },
    {
      icon: TrendingUp,
      title: "SEM Marketing",
      description: "Search Engine Marketing campaigns to drive targeted traffic and maximize your return on advertising investment.",
      color: "cyber-green",
      gradient: "from-cyber-green to-electric-blue",
      stats: "ROI Focused"
    }
  ];

  return (
    <section
      ref={containerRef}
      id="services"
      className="py-32 bg-gradient-to-br from-obsidian via-gray-950 to-obsidian overflow-hidden relative"
    >
      {/* Background effects */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            "radial-gradient(circle at 20% 30%, rgba(0, 255, 136, 0.1) 0%, transparent 60%)",
            "radial-gradient(circle at 80% 70%, rgba(0, 102, 255, 0.1) 0%, transparent 60%)",
            "radial-gradient(circle at 50% 50%, rgba(204, 0, 255, 0.1) 0%, transparent 60%)"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-8xl mx-auto px-6 lg:px-12 mb-20">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Premium services badge */}
          <motion.div
            className="inline-flex items-center space-x-2 px-6 py-3 glass rounded-full border-glass-border mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.4 }}
          >
            <Globe className="text-cyber-green" size={16} />
            <span className="text-sm font-mono text-platinum/80 tracking-wider">
              OUR SERVICES
            </span>
          </motion.div>

          <SplitTextAnimation
            text="Digital Solutions That Drive Growth"
            className="text-5xl lg:text-7xl font-bold font-display mb-8"
            delay={0.3}
            animationType="blur"
            staggerDelay={0.04}
            once={false}
          />
          
          <motion.p
            className="text-xl lg:text-2xl text-platinum/80 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            From SEO optimization to complete e-commerce solutions, we offer comprehensive digital services 
            to help your business succeed online.
          </motion.p>
        </motion.div>
      </div>

      {/* Enhanced Service Cards */}
      <div ref={scrollRef} className="relative">
        <motion.div
          className="flex space-x-8 px-6 lg:px-12"
          style={{ x }}
        >
          {services.concat(services).map((service, index) => (
            <motion.div
              key={`${service.title}-${index}`}
              className="min-w-[400px] p-8 glass-strong rounded-2xl border-glass-border hover:border-cyber-green/30 transition-all duration-300 group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: (index % services.length) * 0.1 }}
              whileHover={{ 
                scale: 1.02,
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <motion.div
                className={`w-20 h-20 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6 shadow-lg`}
                whileHover={{ 
                  scale: 1.1,
                  rotate: 5
                }}
                transition={{ duration: 0.3 }}
              >
                <service.icon className="text-obsidian" size={32} />
              </motion.div>

              <h3 className="text-2xl lg:text-3xl font-bold text-platinum mb-4 font-display group-hover:gradient-text transition-all duration-300">
                {service.title}
              </h3>
              
              <p className="text-platinum/70 leading-relaxed mb-6 text-lg">
                {service.description}
              </p>

              {/* Stats badge */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center px-4 py-2 glass rounded-full border-glass-border">
                  <div className="w-2 h-2 rounded-full bg-cyber-green mr-2 animate-pulse" />
                  <span className="text-sm font-mono text-cyber-green">{service.stats}</span>
                </div>

                <motion.button
                  className="px-6 py-3 bg-gradient-to-r from-cyber-green to-electric-blue text-obsidian rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(0, 255, 136, 0.2)"
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="flex justify-center mt-16"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <div className="flex items-center space-x-3 text-platinum/60">
          <motion.div
            className="w-2 h-2 bg-cyber-green rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-sm font-mono tracking-wider">SCROLL TO EXPLORE ALL SERVICES</span>
          <motion.div
            className="w-2 h-2 bg-electric-blue rounded-full"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
        </div>
      </motion.div>
    </section>
  );
}