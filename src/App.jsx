import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ClockIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";

import FeatureCard from "./components/FeatureCard";
import HowItWorksStep from "./components/HowItWorksStep";


const featuresData = [
  {
    Icon: ClockIcon,
    title: "Fast Rides",
    description:
      "Quick and easy booking with our smart dispatch system ensures you're on your way in minutes.",
  },
  {
    Icon: ShieldCheckIcon,
    title: "Reliable & Safe",
    description:
      "Verified drivers and real-time ride tracking for your complete peace of mind.",
  },
  {
    Icon: CurrencyDollarIcon,
    title: "Affordable",
    description:
      "Transparent and budget-friendly pricing so you always know the cost upfront.",
  },
];


const stepsData = [
  {
    number: "01",
    title: "Request a Ride",
    description: "Open the app and tell us where you're going.",
  },
  {
    number: "02",
    title: "Get Matched",
    description: "A nearby driver will be matched and head your way.",
  },
  {
    number: "03",
    title: "Enjoy Your Trip",
    description: "Sit back, relax, and enjoy a safe and comfortable ride.",
  },
];

export default function App() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 2500);
  };

  return (
    <div className="w-full min-h-screen  text-white">
      {/* Hero Section */}
      <div className="relative w-full h-screen overflow-hidden">
        <video
          src="/videotaxi.mp4"
          autoPlay
          loop
          muted
          playsInline
          poster="/fallback-image.jpg"
          className="absolute w-full h-full object-cover z-10"
        />
        <div className="absolute inset-0 z-20" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-30 flex flex-col items-center justify-center h-full text-center px-6"
        >
          <h1 className="text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent drop-shadow-2xl animate-pulse">
            QuikRyde
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200 font-medium drop-shadow-lg">
            A smarter ride-sharing solution for fast, safe and reliable travel.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 px-8 py-3 bg-yellow-500 text-black font-semibold rounded-2xl shadow-xl hover:bg-yellow-400 transition"
          >
            Launching Soon
          </motion.button>
        </motion.div>

        <div
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30"
          aria-label="Scroll down"
        >
          <div className="animate-bounce text-yellow-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-black">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-4"
          >
            Why Choose QuikRyde?
          </motion.h2>
          <p className="max-w-3xl mx-auto text-gray-300 text-lg mb-12">
            We are a new ride-sharing platform built to provide fast, reliable,
            and affordable rides. We're focused on making your travel simple and
            safe.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuresData.map((feature) => (
              <FeatureCard
                key={feature.title}
                Icon={feature.Icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-gray-900 relative">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Get a Ride in 3 Easy Steps</h2>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-12 relative">
            {stepsData.map((step, index) => (
              <HowItWorksStep
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-yellow-500 to-orange-400 text-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-4">Be the First to Know! </h2>
          <p className="text-xl max-w-2xl mx-auto mb-8 font-medium">
            We're launching first in Rani and will be expanding soon. Enter your
            email below to get notified when we go live.
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <label htmlFor="email-input" className="sr-only">
              Email Address
            </label>
            <input
              id="email-input"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3 rounded-lg text-black placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-8 py-3 bg-black text-yellow-400 font-semibold rounded-lg shadow-lg hover:bg-gray-800 transition relative"
            >
              {submitted ? "Sent!" : "Notify Me"}
            </motion.button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black text-center text-gray-500 border-t border-gray-800">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <p>© {new Date().getFullYear()} QuikRyde. All Rights Reserved.</p>
          <p className="mt-2 text-sm">Made with in India</p>
        </motion.div>
      </footer>
    </div>
  );
}
