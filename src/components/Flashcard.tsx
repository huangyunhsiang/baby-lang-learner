import React from 'react';
import { motion } from 'framer-motion';

interface FlashcardProps {
  label: string;
  imageSrc: string;
  audioText: string;
  lang?: string;
  onClick?: (label: string) => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ label, imageSrc, audioText, lang = 'zh-TW', onClick }) => {
  const speak = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance();
      utterance.text = audioText;
      utterance.lang = lang;
      utterance.pitch = 1.5;
      utterance.rate = 0.8;
      utterance.volume = 1.0;
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn('SpeechSynthesis not supported');
    }
  };

  const handleClick = () => {
    speak();
    onClick?.(label);
  };

  return (
    <motion.div
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center cursor-pointer"
    >
      <img src={imageSrc} alt={label} className="w-32 h-32 object-contain" />
      <motion.h2
        className="mt-4 text-h text-h"
        whileTap={{ scale: 1.05 }}
      >
        {label}
      </motion.h2>
    </motion.div>
  );
};

export default Flashcard;