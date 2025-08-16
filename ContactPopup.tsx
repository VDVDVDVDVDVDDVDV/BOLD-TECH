import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, MessageCircle, Phone, Send } from 'lucide-react';

interface ContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'project' | 'demo' | 'general';
}

export default function ContactPopup({ isOpen, onClose, type }: ContactPopupProps) {
  const getTitle = () => {
    switch (type) {
      case 'project':
        return 'Start Your Project';
      case 'demo':
        return 'Schedule Demo';
      default:
        return 'Get in Touch';
    }
  };

  const getWhatsAppMessage = () => {
    switch (type) {
      case 'project':
        return `Hi BOLD TECH! 👋\n\nI'm interested in starting a new project with your team.\n\nCould you please provide more details about:\n• Your development process\n• Project timeline\n• Pricing structure\n• Available services\n\nLooking forward to hearing from you!\n\nBest regards`;
      case 'demo':
        return `Hi BOLD TECH! 👋\n\nI'd like to schedule a demo to learn more about your services.\n\nI'm particularly interested in:\n• Website development\n• E-commerce solutions\n• SEO services\n• Analytics integration\n\nPlease let me know your available times.\n\nThanks!`;
      default:
        return `Hi BOLD TECH! 👋\n\nI'm interested in learning more about your web development services.\n\nCould you please share more information about your offerings?\n\nThank you!`;
    }
  };

  const getEmailSubject = () => {
    switch (type) {
      case 'project':
        return 'New Project Inquiry - BOLD TECH';
      case 'demo':
        return 'Demo Request - BOLD TECH Services';
      default:
        return 'Service Inquiry - BOLD TECH';
    }
  };

  const getEmailBody = () => {
    switch (type) {
      case 'project':
        return `Hi BOLD TECH Team,

I hope this email finds you well.

I'm interested in starting a new project with your team and would like to discuss the following:

• Project requirements and scope
• Development timeline
• Budget and pricing
• Your expertise in HTML5, CSS3, and JavaScript
• SEO and analytics integration

I've reviewed your portfolio and am impressed with your work on projects like NITROGEN Beauty Salon, Runner's Gear Log, and The Cycle Store Nagpur.

Could we schedule a call to discuss my project requirements in detail?

Looking forward to your response.

Best regards,
[Your Name]
[Your Contact Information]`;

      case 'demo':
        return `Hi BOLD TECH Team,

I would like to schedule a demo to learn more about your web development services.

I'm particularly interested in:
• Website development and design
• E-commerce solutions
• SEO optimization
• Analytics and performance tracking
• Landing page creation

Please let me know your available times for a demo session.

Thank you for your time.

Best regards,
[Your Name]
[Your Contact Information]`;

      default:
        return `Hi BOLD TECH Team,

I'm interested in learning more about your web development services.

Could you please provide information about your offerings and how you can help with my project requirements?

Thank you.

Best regards,
[Your Name]
[Your Contact Information]`;
    }
  };

  const handleWhatsApp = () => {
    const phoneNumber = '+918799931399';
    const message = encodeURIComponent(getWhatsAppMessage());
    const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${message}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  const handleEmail = () => {
    const subject = encodeURIComponent(getEmailSubject());
    const body = encodeURIComponent(getEmailBody());
    const emailUrl = `mailto:boldtech2005@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = emailUrl;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-obsidian/80 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
          >
            <div className="glass-strong border-glass-border rounded-2xl p-8 max-w-md w-full mx-4">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-platinum">{getTitle()}</h3>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={20} className="text-platinum/60" />
                </button>
              </div>

              {/* Content */}
              <p className="text-platinum/80 mb-8 text-center">
                How would you like to get in touch with us?
              </p>

              {/* Action Buttons */}
              <div className="space-y-4">
                {/* WhatsApp Button */}
                <motion.button
                  onClick={handleWhatsApp}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <MessageCircle size={20} />
                  <span>Continue on WhatsApp</span>
                  <Phone size={16} />
                </motion.button>

                {/* Email Button */}
                <motion.button
                  onClick={handleEmail}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 glass border border-glass-border text-platinum rounded-xl font-semibold hover:border-cyber-green/30 transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Mail size={20} />
                  <span>Send via Email</span>
                  <Send size={16} />
                </motion.button>
              </div>

              {/* Contact Info */}
              <div className="mt-8 pt-6 border-t border-glass-border text-center">
                <p className="text-sm text-platinum/60 mb-2">Or reach us directly</p>
                <div className="flex items-center justify-center gap-4 text-sm">
                  <a
                    href="tel:+918799931399"
                    className="text-cyber-green hover:text-electric-blue transition-colors"
                  >
                    +91 8799931399
                  </a>
                  <span className="text-platinum/40">•</span>
                  <a
                    href="mailto:boldtech2005@gmail.com"
                    className="text-cyber-green hover:text-electric-blue transition-colors"
                  >
                    boldtech2005@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}