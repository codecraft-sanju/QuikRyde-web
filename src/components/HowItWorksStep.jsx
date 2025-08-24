import React from "react";
import { motion } from "framer-motion";

export default function HowItWorksStep({ number, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="flex flex-col items-center max-w-xs hover:scale-105 transition-transform"
    >
      <div className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 
      text-5xl font-extrabold mb-3">
        {number}
      </div>
      <h3 className="text-2xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
}
