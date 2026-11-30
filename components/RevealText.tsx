
import React from 'react';
import { motion } from 'framer-motion';

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  mode?: 'words' | 'chars';
}

export const RevealText: React.FC<RevealTextProps> = ({ 
  text, 
  className = "", 
  delay = 0, 
  tag = 'h2',
  mode = 'words'
}) => {
  const Tag = tag;
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: mode === 'chars' ? 0.02 : 0.08, 
        delayChildren: delay 
      },
    },
  };

  const item = {
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    hidden: {
      opacity: 0,
      y: "110%",
      rotateX: 25,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const elements = mode === 'words' ? text.split(" ") : text.split("");

  return (
    <Tag className={`${className} perspective-1000`}>
      <motion.span
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10% 0px" }}
        className="inline-flex flex-wrap"
      >
        {elements.map((el, index) => (
          <span
            key={index}
            className="overflow-hidden inline-block leading-[1.1]"
            style={{ paddingBottom: '0.1em' }}
          >
            <motion.span
              variants={item}
              className="inline-block whitespace-pre"
            >
              {el}{mode === 'words' && index !== elements.length - 1 ? "\u00A0" : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
};
