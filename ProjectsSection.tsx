import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import SplitTextAnimation from './SplitTextAnimation';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

// Import your actual project images
import nitrogenImage from 'figma:asset/4dd2ce0f10830df89811d6b775a668412d5623da.png';
import runnersGearImage from 'figma:asset/f2b71942251b6a053335f2c5f747b6c4e82f55ff.png';
import urbanLivingsImage from 'figma:asset/84c75b47e848664e3c7baf002f8439aabc247155.png';
import cycleStoreImage from 'figma:asset/20a5fd8abccd0c2beaf7ae0348673ba1c4e214e7.png';
import bigCatSocietyImage from 'figma:asset/503488a2bc6142f94befc0a566e2e909073064a7.png';
import konstruktionImage from 'figma:asset/3478323598578c253f32ffbc90f95658d448cc46.png';

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  link: string;
}

interface ProjectsSectionProps {
  onOpenContactPopup: (type: 'project' | 'demo' | 'general') => void;
}

export default function ProjectsSection({ onOpenContactPopup }: ProjectsSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects: Project[] = [
    {
      title: 'NITROGEN Beauty Salon',
      description: 'Premium beauty salon website with signature services including hair care, skin care, and makeup artistry. Features elegant dark design with smooth animations.',
      image: nitrogenImage,
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      category: 'Beauty & Wellness',
      link: 'https://demoforsalon.netlify.app/'
    },
    {
      title: 'Runner\'s Gear Log',
      description: 'E-commerce platform for elite running equipment in Pune. Dynamic website with product showcase and modern athletic design aesthetics.',
      image: runnersGearImage,
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      category: 'Sports & E-commerce',
      link: 'https://runnersgear.netlify.app/'
    },
    {
      title: 'Urban Livings Projects',
      description: 'Professional architecture and construction company website showcasing modern urban development projects with sophisticated design.',
      image: urbanLivingsImage,
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      category: 'Architecture & Construction',
      link: 'https://ajanatabuilders.netlify.app/websitedemos.net/construction-04/projects/index.html'
    },
    {
      title: 'The Cycle Store Nagpur',
      description: 'Nagpur\'s biggest bicycle destination website featuring comprehensive bike collections for professional cyclists, fitness enthusiasts, and daily commuters.',
      image: cycleStoreImage,
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      category: 'Retail & E-commerce',
      link: 'https://thecyclesstore.in/#home'
    },
    {
      title: 'Asiatic Big Cat Society',
      description: 'Wildlife conservation NGO website dedicated to preserving Asia\'s greatest treasures - the majestic tigers. Features programs, gallery, and conservation initiatives.',
      image: bigCatSocietyImage,
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      category: 'Non-Profit & Conservation',
      link: 'https://abcsocietyindia.org/'
    },
    {
      title: 'KONSTRUKTION',
      description: 'Modern construction and architecture company website with "Build. Invest." philosophy, showcasing innovative construction projects and investment opportunities.',
      image: konstruktionImage,
      technologies: ['HTML5', 'CSS3', 'JavaScript'],
      category: 'Construction & Investment',
      link: 'https://konstructions.netlify.app/'
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-neon-purple/5 via-transparent to-electric-blue/5" />
        
        {/* Animated Grid Pattern */}
        <motion.div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(204, 0, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(204, 0, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%']
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-2 glass border border-glass-border rounded-full mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-neon-purple font-mono text-sm font-medium tracking-wide uppercase">
              Our Projects
            </span>
          </motion.div>

          <h2 className="mb-6">
            {isInView && (
              <SplitTextAnimation 
                text="Recent Work" 
                delay={0.4}
              />
            )}
          </h2>

          <motion.p
            className="text-lg text-platinum/80 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Explore our diverse portfolio showcasing innovative web solutions across various industries, 
            from e-commerce platforms to conservation initiatives.
          </motion.p>
        </motion.div>

        {/* Enhanced Projects Grid - Now supports 6 projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl glass-strong border border-glass-border hover:border-cyber-green/30 transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 + (index * 0.15) }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 255, 136, 0.1)"
              }}
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-obsidian/80 backdrop-blur-md border border-glass-border rounded-full text-xs font-medium text-cyber-green">
                    {project.category}
                  </span>
                </div>

                {/* Enhanced Overlay */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyber-green/95 to-electric-blue/95 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <div className="text-center p-6">
                    <motion.h4 
                      className="text-xl font-bold text-obsidian mb-3"
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {project.title}
                    </motion.h4>
                    
                    <motion.a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-obsidian/20 border border-obsidian/40 rounded-xl text-obsidian font-medium flex items-center gap-2 hover:bg-obsidian/30 transition-colors mx-auto"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <ExternalLink size={16} />
                      View Project
                    </motion.a>
                  </div>
                </motion.div>

                {/* Project Status Indicator */}
                <motion.div
                  className="absolute top-3 right-3 w-3 h-3 bg-cyber-green rounded-full"
                  animate={{ 
                    boxShadow: [
                      "0 0 10px rgba(0, 255, 136, 0.5)",
                      "0 0 20px rgba(0, 255, 136, 0.8)",
                      "0 0 10px rgba(0, 255, 136, 0.5)"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-platinum mb-3 group-hover:text-cyber-green transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-platinum/70 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technology Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={tech}
                      className="px-3 py-1 glass border border-glass-border rounded-full text-xs font-medium text-platinum/80 hover:text-cyber-green hover:border-cyber-green/30 transition-all duration-300"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 1.2 + (index * 0.15) + (techIndex * 0.05) }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Animated Border Effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `conic-gradient(from 0deg, transparent, var(--cyber-green), transparent)`,
                  padding: '1px',
                  mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  maskComposite: 'subtract'
                }}
                animate={{
                  rotate: [0, 360]
                }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          ))}
        </div>

        {/* Enhanced Call to Action */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 2 }}
        >
          <div className="glass-strong rounded-2xl p-8 border-glass-border relative overflow-hidden">
            {/* Animated Background */}
            <motion.div
              className="absolute inset-0 opacity-20"
              animate={{
                background: [
                  "radial-gradient(circle at 30% 70%, rgba(0, 255, 136, 0.2) 0%, transparent 50%)",
                  "radial-gradient(circle at 70% 30%, rgba(0, 102, 255, 0.2) 0%, transparent 50%)"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
            />

            <div className="relative z-10">
              <h3 className="text-2xl lg:text-3xl font-bold text-platinum mb-4">
                Ready to Start Your Project?
              </h3>
              <p className="text-platinum/80 mb-6 max-w-2xl mx-auto">
                Let's discuss how we can bring your vision to life with our expertise in web development and digital solutions.
              </p>
              
              <motion.button
                onClick={() => onOpenContactPopup('project')}
                className="group px-10 py-4 bg-gradient-to-r from-neon-purple via-electric-blue to-cyber-green text-obsidian font-semibold rounded-xl relative overflow-hidden"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 25px 50px rgba(204, 0, 255, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center gap-3">
                  Start Your Project
                  <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyber-green via-electric-blue to-neon-purple"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}