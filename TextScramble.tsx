import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface TextScrambleProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function TextScramble({ text, className = '', delay = 0 }: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text); // Show text immediately
  const [isScrambling, setIsScrambling] = useState(false);

  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';

  useEffect(() => {
    const timer = setTimeout(() => {
      scrambleText();
    }, delay);

    return () => clearTimeout(timer);
  }, [text, delay]);

  const scrambleText = () => {
    setIsScrambling(true);
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(prev => 
        text
          .split('')
          .map((char, index) => {
            if (index < iteration) {
              return char;
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(interval);
        setIsScrambling(false);
      }

      iteration += 1 / 3;
    }, 30);
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      onHoverStart={() => !isScrambling && scrambleText()}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {displayText}
    </motion.span>
  );
}