import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Phone, MessageCircle } from 'lucide-react';

export function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show after a short delay
    setTimeout(() => setIsVisible(true), 1000);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* WhatsApp Button - Bottom Right */}
      <motion.a
        href="https://wa.me/919876543210?text=Hi, I would like to book an appointment"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          y: [0, -10, 0]
        }}
        transition={{
          scale: { duration: 0.3 },
          opacity: { duration: 0.3 },
          y: {
            duration: 2,
            repeat: Infinity,
            repeatType: "loop"
          }
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </motion.a>

      {/* Call Button - Bottom Left */}
      <motion.a
        href="tel:+919876543210"
        className="fixed bottom-6 left-6 z-40 w-14 h-14 bg-[#0B6E6E] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          y: [0, -10, 0]
        }}
        transition={{
          scale: { duration: 0.3, delay: 0.2 },
          opacity: { duration: 0.3, delay: 0.2 },
          y: {
            duration: 2,
            repeat: Infinity,
            repeatType: "loop",
            delay: 0.5
          }
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Phone className="w-7 h-7 text-white" />
      </motion.a>
    </>
  );
}
