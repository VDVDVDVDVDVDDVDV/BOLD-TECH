import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import TextScramble from './TextScramble';
import SplitTextAnimation from './SplitTextAnimation';
import { ArrowRight, Play, TrendingUp, Globe, Zap, Shield, Monitor, BarChart3, Heart, Rocket, Music, Star } from 'lucide-react';

interface HeroSectionProps {
  onOpenContactPopup: (type: 'project' | 'demo' | 'general') => void;
}

export default function HeroSection({ onOpenContactPopup }: HeroSectionProps) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Background parallax
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  // Optimized laptop transition - single transform calculation
  const laptopTransform = useTransform(
    scrollYProgress,
    [0, 0.5, 0.8],
    [
      "translate3d(0px, 0px, 0px) scale(1) rotateZ(0deg)",
      "translate3d(-150px, 400px, 0px) scale(0.95) rotateZ(2deg)",
      "translate3d(-300px, 800px, 0px) scale(0.9) rotateZ(5deg)"
    ]
  );
  const laptopOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7], [1, 1, 0.2]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Throttle mouse movement for better performance
      requestAnimationFrame(() => {
        setMousePosition({
          x: (e.clientX - window.innerWidth / 2) * 0.005,
          y: (e.clientY - window.innerHeight / 2) * 0.005
        });
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const stats = [
    { value: "$2.5B+", label: "Annual Revenue", icon: TrendingUp },
    { value: "150+", label: "Global Markets", icon: Globe },
    { value: "10M+", label: "Users Worldwide", icon: Zap },
    { value: "99.9%", label: "Uptime SLA", icon: Shield }
  ];

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen bg-gradient-to-br from-obsidian via-gray-950 to-obsidian overflow-hidden"
    >
      {/* Simplified background effects */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{ y }}
        animate={{
          background: [
            "radial-gradient(circle at 30% 20%, rgba(0, 255, 136, 0.08) 0%, transparent 60%)",
            "radial-gradient(circle at 70% 80%, rgba(0, 102, 255, 0.08) 0%, transparent 60%)"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Optimized laptop mockup */}
      <motion.div
        className="fixed top-24 right-8 lg:right-16 xl:right-24 2xl:right-32 z-20"
        initial={{ opacity: 0, transform: "scale(0.8)" }}
        animate={{ opacity: 1, transform: "scale(1)" }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          transform: laptopTransform,
          opacity: laptopOpacity,
          willChange: "transform, opacity",
          // Subtle mouse parallax with hardware acceleration
          translateX: mousePosition.x,
          translateY: mousePosition.y,
        }}
      >
        <div className="relative group">
          {/* Optimized laptop container */}
          <motion.div
            className="relative w-[480px] h-[320px] lg:w-[520px] lg:h-[340px]"
            style={{ willChange: "transform" }}
            whileHover={{ 
              scale: 1.02,
              transition: { duration: 0.2, ease: "easeOut" }
            }}
          >
            {/* Laptop screen with reduced effects during scroll */}
            <motion.div
              className="relative w-full h-full rounded-2xl overflow-hidden"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                willChange: "transform",
                transform: "rotateX(-1deg) translateZ(0)"
              }}
              animate={{
                boxShadow: [
                  "0 20px 40px rgba(255, 107, 53, 0.1)",
                  "0 20px 40px rgba(59, 130, 246, 0.1)"
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Screen bezel */}
              <div className="absolute inset-3 rounded-xl bg-white/95 shadow-inner overflow-hidden">
                {/* Simplified screen content */}
                <div className="relative w-full h-full rounded-xl bg-gradient-to-br from-white via-gray-50/50 to-white">
                  
                  {/* Website header */}
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-14 bg-white/90 border-b border-gray-100/80 flex items-center justify-between px-5"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.4 }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center">
                        <Monitor size={14} className="text-white" />
                      </div>
                      <span className="font-display text-gray-800 font-semibold text-sm">YourBusiness</span>
                    </div>
                    <div className="hidden sm:flex items-center space-x-5 text-xs font-medium">
                      <span className="text-blue-600 font-semibold">Home</span>
                      <span className="text-gray-600">About</span>
                      <span className="text-gray-600">Services</span>
                      <span className="text-gray-600">Contact</span>
                    </div>
                  </motion.div>

                  {/* Website content */}
                  <motion.div
                    className="absolute top-14 left-0 right-0 bottom-0 px-5 py-6 flex flex-col"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8, duration: 0.4 }}
                  >
                    {/* Main headline */}
                    <div className="text-center mb-5">
                      <h1 className="font-display text-xl lg:text-2xl font-bold bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-2">
                        Your Business Website
                      </h1>
                      <p className="text-xs text-gray-600 max-w-xs mx-auto">
                        Professional web solutions with vibrant design
                      </p>
                    </div>

                    {/* CTA buttons */}
                    <div className="flex justify-center space-x-2 mb-5">
                      <button className="px-4 py-1.5 bg-gradient-to-r from-orange-400 to-pink-500 text-white rounded-lg text-xs font-semibold">
                        Get Started
                      </button>
                      <button className="px-4 py-1.5 border border-blue-200 text-blue-600 rounded-lg text-xs font-semibold">
                        Learn More
                      </button>
                    </div>

                    {/* Simplified feature grid */}
                    <div className="grid grid-cols-2 gap-2 max-w-xs mx-auto flex-1">
                      {[
                        { icon: BarChart3, label: "Analytics", bg: "bg-blue-50" },
                        { icon: Heart, label: "Engagement", bg: "bg-pink-50" },
                        { icon: Rocket, label: "Growth", bg: "bg-purple-50" },
                        { icon: Music, label: "Creative", bg: "bg-orange-50" }
                      ].map((feature, index) => (
                        <div
                          key={feature.label}
                          className={`p-2.5 ${feature.bg} rounded-lg text-center`}
                        >
                          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center mx-auto mb-1.5">
                            <feature.icon className="text-white" size={12} />
                          </div>
                          <span className="text-xs font-semibold text-gray-700">{feature.label}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Optimized keyboard section */}
            <motion.div
              className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-[460px] lg:w-[500px] h-14 rounded-b-2xl border-t-0"
              style={{
                background: "linear-gradient(180deg, rgba(20,20,20,0.95) 0%, rgba(30,30,30,0.98) 100%)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                transformOrigin: "top center",
                transform: "rotateX(65deg) translateZ(-8px)",
                willChange: "transform"
              }}
            >
              {/* Keyboard keys - simplified */}
              <div className="absolute inset-2 grid grid-cols-14 gap-1 p-2">
                {Array.from({ length: 14 }, (_, i) => (
                  <div
                    key={i}
                    className="h-2.5 bg-gradient-to-b from-gray-600 to-gray-700 rounded-sm border border-gray-500/30"
                    style={{ willChange: "transform" }}
                  />
                ))}
              </div>

              {/* Middle row */}
              <div className="absolute top-6 left-2 right-2 grid grid-cols-13 gap-1 px-2">
                {Array.from({ length: 13 }, (_, i) => (
                  <div
                    key={i}
                    className="h-2.5 bg-gradient-to-b from-gray-600 to-gray-700 rounded-sm border border-gray-500/30"
                  />
                ))}
              </div>

              {/* Bottom row */}
              <div className="absolute bottom-2 left-2 right-2 flex space-x-1">
                <div className="h-2.5 w-10 bg-gradient-to-b from-gray-600 to-gray-700 rounded-sm" />
                <div className="h-2.5 flex-1 bg-gradient-to-b from-gray-600 to-gray-700 rounded-sm" />
                <div className="h-2.5 w-10 bg-gradient-to-b from-gray-600 to-gray-700 rounded-sm" />
              </div>

              {/* Trackpad */}
              <div className="absolute bottom-1 right-8 w-14 h-3 rounded-sm border border-glass-border bg-gray-800/60" />

              {/* Power button */}
              <motion.div
                className="absolute top-1 right-2 w-2.5 h-1.5 rounded-full bg-gradient-to-r from-green-400 to-green-500"
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>

            {/* Laptop base */}
            <div
              className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-20 h-3 rounded-full"
              style={{
                background: "linear-gradient(90deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.02) 100%)",
                border: "1px solid rgba(255, 255, 255, 0.1)"
              }}
            />
          </motion.div>

          {/* Status indicator */}
          <motion.div
            className="absolute -bottom-14 left-1/2 transform -translate-x-1/2 flex items-center space-x-2 text-platinum/60 text-xs font-mono"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-orange-400 to-pink-500" />
            <span>SCROLL TO EXPLORE</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Main content */}
      <motion.div
        className="relative z-10 flex items-center min-h-screen px-6 lg:px-12 xl:px-16"
        style={{ y, opacity }}
      >
        <div className="max-w-8xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
            {/* Enhanced left column */}
            <div className="space-y-fluid max-w-3xl">
              {/* Premium enterprise badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="inline-flex items-center space-x-3 px-5 py-3 glass rounded-full border-glass-border group hover:border-cyber-green/30 transition-colors duration-300">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyber-green to-electric-blue animate-pulse" />
                  <span className="caption text-platinum/80">ENTERPRISE PLATFORM 2025</span>
                </div>
              </motion.div>

              {/* Hero headline */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="space-y-4"
              >
                <h1 className="font-display leading-none flex flex-wrap items-baseline">
                  <motion.span 
                    className="gradient-text mr-6"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.4 }}
                  >
                    <TextScramble text="BOLD" delay={400} className="gradient-text" />
                  </motion.span>
                  <motion.span 
                    className="text-platinum"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                  >
                    <TextScramble text="TECH" delay={600} />
                  </motion.span>
                </h1>
              </motion.div>

              {/* Subheading */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.8 }}
                className="space-y-6"
              >
                <SplitTextAnimation
                  text="Powering the next generation of digital transformation for Fortune 500 companies worldwide."
                  className="lead text-platinum/90 max-w-2xl text-balance"
                  delay={0.9}
                  animationType="fadeUp"
                  staggerDelay={0.01}
                />
                <p className="text-platinum/70 max-w-xl text-pretty">
                  Trusted by industry leaders to deliver scalable, secure, and innovative solutions that drive measurable business outcomes across global markets.
                </p>
              </motion.div>

              {/* CTA section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 2.4 }}
                className="flex flex-col sm:flex-row gap-4 pt-4"
              >
                <motion.button
                  onClick={() => onOpenContactPopup('demo')}
                  className="group relative flex items-center justify-center space-x-3 px-8 py-4 bg-gradient-to-r from-cyber-green to-electric-blue text-obsidian rounded-xl font-semibold shadow-lg overflow-hidden"
                  whileHover={{ 
                    scale: 1.02,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 font-primary">Schedule Demo</span>
                  <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
                
                <motion.button
                  onClick={() => onOpenContactPopup('project')}
                  className="group flex items-center justify-center space-x-3 px-8 py-4 glass-strong border-glass-border text-platinum rounded-xl font-semibold hover:border-cyber-green/30 transition-colors duration-300"
                  whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="font-primary">Get Started</span>
                </motion.button>
              </motion.div>

              {/* Stats grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 2.8 }}
                className="grid grid-cols-2 lg:grid-cols-4 gap-8 pt-12"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center group"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: 3 + index * 0.1,
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                  >
                    <div className="flex justify-center mb-3">
                      <stat.icon className="text-cyber-green transition-transform duration-300 group-hover:scale-110" size={28} />
                    </div>
                    <div className="font-display text-3xl font-bold text-platinum mb-2">{stat.value}</div>
                    <div className="caption text-platinum/60">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right column spacer */}
            <div className="hidden lg:block" />
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-3"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="caption text-platinum/60">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-cyber-green via-electric-blue to-transparent rounded-full" />
      </motion.div>
    </section>
  );
}