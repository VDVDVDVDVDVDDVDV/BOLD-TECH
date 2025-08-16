import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

interface SplitTextAnimationProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  staggerDelay?: number;
  animationType?: 'fadeUp' | 'scale' | 'rotate' | 'blur';
  once?: boolean;
}

const SplitTextAnimation: React.FC<SplitTextAnimationProps> = ({
  text,
  className = '',
  delay = 0,
  duration = 0.6,
  staggerDelay = 0.03,
  animationType = 'fadeUp',
  once = true,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.3 });

  // Split text into words and characters
  const words = text.split(' ');

  const getAnimationVariants = () => {
    switch (animationType) {
      case 'scale':
        return {
          hidden: { opacity: 0, scale: 0.3, filter: 'blur(10px)' },
          visible: { 
            opacity: 1, 
            scale: 1, 
            filter: 'blur(0px)',
            transition: { 
              duration,
              ease: [0.25, 0.46, 0.45, 0.94]
            }
          }
        };
      case 'rotate':
        return {
          hidden: { opacity: 0, rotateX: 90, transformOrigin: 'bottom' },
          visible: { 
            opacity: 1, 
            rotateX: 0,
            transition: { 
              duration,
              ease: [0.25, 0.46, 0.45, 0.94]
            }
          }
        };
      case 'blur':
        return {
          hidden: { opacity: 0, filter: 'blur(20px)', y: 20 },
          visible: { 
            opacity: 1, 
            filter: 'blur(0px)', 
            y: 0,
            transition: { 
              duration,
              ease: [0.25, 0.46, 0.45, 0.94]
            }
          }
        };
      default: // fadeUp
        return {
          hidden: { opacity: 0, y: 50 },
          visible: { 
            opacity: 1, 
            y: 0,
            transition: { 
              duration,
              ease: [0.25, 0.46, 0.45, 0.94]
            }
          }
        };
    }
  };

  const variants = getAnimationVariants();

  return (
    <motion.div ref={ref} className={className} style={{ willChange: 'transform, opacity' }}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block">
          {word.split('').map((char, charIndex) => {
            const totalIndex = words.slice(0, wordIndex).join('').length + wordIndex + charIndex;
            
            return (
              <motion.span
                key={`${wordIndex}-${charIndex}`}
                className="inline-block"
                variants={variants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                transition={{
                  delay: delay + (totalIndex * staggerDelay),
                }}
                style={{ willChange: 'transform, opacity' }}
              >
                {char}
              </motion.span>
            );
          })}
          {wordIndex < words.length - 1 && (
            <motion.span
              className="inline-block"
              variants={variants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{
                delay: delay + ((words.slice(0, wordIndex + 1).join('').length + wordIndex) * staggerDelay),
              }}
              style={{ willChange: 'transform, opacity' }}
            >
              &nbsp;
            </motion.span>
          )}
        </span>
      ))}
    </motion.div>
  );
};

export default SplitTextAnimation;