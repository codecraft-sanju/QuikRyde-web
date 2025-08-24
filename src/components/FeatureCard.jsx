import React from "react";
import { motion } from "framer-motion";

export default function FeatureCard({ Icon, title, description }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, rotateX: 5, rotateY: 5 }}
      transition={{ type: "spring", stiffness: 200, damping: 10 }}
      className="relative bg-gray-900 p-8 rounded-2xl shadow-lg flex flex-col items-center 
      hover:shadow-yellow-500/30 hover:shadow-2xl transition-all duration-300"
    >
      <div className="p-4 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 shadow-lg mb-4">
        <Icon className="h-12 w-12 text-black" />
      </div>
      <h3 className="text-2xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </motion.div>
  );
}
