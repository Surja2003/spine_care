import React from 'react';
import { motion } from 'motion/react';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
  className?: string;
}

export function Button({ 
  variant = 'primary', 
  children, 
  icon, 
  href,
  className = '',
  ...props 
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 cursor-pointer border-2";
  
  const variants = {
    primary: "bg-[#0B6E6E] text-white border-[#0B6E6E] hover:shadow-[0_8px_30px_rgba(11,110,110,0.12)]",
    secondary: "bg-transparent text-[#0B6E6E] border-[#74A98A] hover:bg-[#EFF6F5]",
    ghost: "bg-transparent text-[#0B6E6E] border-transparent hover:bg-[#EFF6F5]",
  };

  const content = (
    <>
      {children}
      {icon && <span>{icon}</span>}
    </>
  );

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClassName}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={combinedClassName}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
}