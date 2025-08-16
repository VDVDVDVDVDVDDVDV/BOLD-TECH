import { motion, useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactSection() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.3 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Send message via WhatsApp
    const phoneNumber = '+918799931399';
    const message = `Hi BOLD TECH! 👋

New Contact Form Message:

Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}

Looking forward to hearing from you!`;

    const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Show success state
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' }); // Reset form
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "boldtech2005@gmail.com",
      color: "cyber-green"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 87999 31399",
      color: "electric-blue"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Nagpur,440010",
      color: "neon-purple"
    }
  ];

  return (
    <section
      ref={containerRef}
      id="contact"
      className="py-20 bg-gradient-to-br from-bold-black via-gray-900 to-bold-black relative overflow-hidden"
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(circle at 20% 20%, rgba(152, 251, 152, 0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 80%, rgba(221, 160, 221, 0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 50% 50%, rgba(152, 251, 152, 0.1) 0%, transparent 50%)"
          ]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl mb-6 text-pure-white">
            Let's <span className="text-mint-green">Connect</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to start your next project? Get in touch and let's create something bold together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-pure-white/10 backdrop-blur-md rounded-3xl p-8 border border-gray-700"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-2xl mb-8 text-pure-white">Send us a message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <label className="block text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-pure-white/10 border border-gray-600 rounded-xl text-pure-white placeholder-gray-400 focus:outline-none focus:border-mint-green transition-colors"
                  placeholder="Your name"
                  required
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <label className="block text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-pure-white/10 border border-gray-600 rounded-xl text-pure-white placeholder-gray-400 focus:outline-none focus:border-mint-green transition-colors"
                  placeholder="your@email.com"
                  required
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <label className="block text-gray-300 mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 bg-pure-white/10 border border-gray-600 rounded-xl text-pure-white placeholder-gray-400 focus:outline-none focus:border-mint-green transition-colors resize-none"
                  placeholder="Tell us about your project..."
                  required
                />
              </motion.div>

              <motion.button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-mint-green to-lavender text-bold-black rounded-xl flex items-center justify-center space-x-2 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                {isSubmitted ? (
                  <>
                    <CheckCircle size={20} />
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Send Message</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-pure-white/5 backdrop-blur-md rounded-3xl p-8 border border-gray-800">
              <h3 className="text-2xl mb-6 text-pure-white">Get in touch</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                We're here to help bring your vision to life. Whether you have a specific 
                project in mind or just want to explore possibilities, let's start a conversation.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    className="flex items-center space-x-4 group"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    whileHover={{ x: 10 }}
                  >
                    <motion.div
                      className={`w-12 h-12 rounded-full bg-${info.color} flex items-center justify-center`}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <info.icon className="text-bold-black" size={20} />
                    </motion.div>
                    <div>
                      <h4 className="text-pure-white">{info.title}</h4>
                      <p className="text-gray-400 group-hover:text-mint-green transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <motion.div
              className="bg-pure-white/5 backdrop-blur-md rounded-3xl p-8 border border-gray-800 h-64 flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-center">
                <MapPin className="text-mint-green mx-auto mb-4" size={48} />
                <h4 className="text-pure-white mb-2">Visit Our Office</h4>
                <p className="text-gray-400">Nagpur,Shankar Nagar</p>
                <p className="text-gray-400">Nagpur,440010</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.div
        className="mt-20 pt-8 border-t border-gray-800 text-center"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <p className="text-gray-400">
          © 2025 BOLD TECH. All rights reserved. Built with ❤️ and lots of coffee.
        </p>
      </motion.div>
    </section>
  );
}