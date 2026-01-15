"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  MdRocket,
  MdStar,
  MdTrendingUp,
  MdCheckCircle,
  MdEmojiEvents, // Changed from MdAward
  MdWorkspacePremium
} from 'react-icons/md';
import type { Variants } from "framer-motion";
import type { TargetAndTransition } from "framer-motion";
const CTASection: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  const floatingAnimation: TargetAndTransition = {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const pulseAnimation: TargetAndTransition = {
    scale: [1, 1.1, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const rotateAnimation: TargetAndTransition = {
    rotate: 360,
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear"
    }
  };

  const starAnimation: TargetAndTransition = {
    scale: [1, 1.5, 1],
    rotate: [0, 180, 360],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: {
      y: 40,
      opacity: 0,
      scale: 0.8
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  const lineVariants: Variants = {
    hidden: { width: 0 },
    visible: {
      width: "100%",
      transition: {
        duration: 1.5,
        ease: "easeInOut",
        delay: 0.5
      }
    }
  };

  const particles = Array.from({ length: 20 }, (_, i) => i);

  return (
    <section className="relative py-16 sm:py-20 md:py-24 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-amber-50">
        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(to right, #fb923c 1px, transparent 1px),
                             linear-gradient(to bottom, #fb923c 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        {/* Floating circles */}
        <motion.div
          animate={floatingAnimation}
          className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 bg-gradient-to-r from-orange-200 to-amber-200 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        />

        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            transition: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
          className="absolute top-1/3 right-1/4 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full mix-blend-multiply filter blur-lg opacity-20"
        />

        <motion.div
          animate={rotateAnimation}
          className="absolute bottom-1/4 left-1/3 w-40 h-40 sm:w-56 sm:h-56 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full mix-blend-multiply filter blur-2xl opacity-10"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Award badge - Using MdEmojiEvents instead of MdAward */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center justify-center mb-6 sm:mb-8"
          >
            <motion.div
              animate={starAnimation}
              className="relative"
            >
              <MdEmojiEvents className="text-4xl sm:text-5xl text-orange-500" />
              <motion.div
                animate={pulseAnimation}
                className="absolute inset-0 bg-orange-500 rounded-full blur-sm"
              />
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            Ready to get started?
          </motion.h1>

          {/* Animated divider line */}
          <motion.div
            variants={lineVariants}
            className="h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent mb-8 mx-auto max-w-md"
          />

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-xl sm:text-2xl text-gray-600 mb-8 sm:mb-10 max-w-2xl mx-auto"
          >
            Lets build reliable, scalable, and high-impact digital solutions tailored to your business goals. Partner with a team committed to quality and results.
          </motion.p>

          {/* Main CTA Button */}
          <motion.div
            variants={itemVariants}
            className="relative inline-block"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 25px 50px -12px rgba(249, 115, 22, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden bg-gradient-to-r from-orange-500 to-amber-500 text-white px-10 sm:px-14 py-4 sm:py-5 rounded-xl sm:rounded-2xl font-bold text-lg sm:text-xl shadow-2xl transition-all duration-500"
            >
              {/* Button glow effect */}
              <motion.div
                animate={pulseAnimation}
                className="absolute inset-0 bg-gradient-to-r from-orange-400 to-amber-400 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500"
              />

              {/* Button text */}
              <span className="relative z-10 flex items-center justify-center">
                <motion.span
                  animate={isHovered ? { x: 5 } : { x: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  GET STARTED NOW
                </motion.span>
                <motion.div
                  animate={isHovered ? { x: 10 } : { x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="ml-3"
                >
                  <MdRocket className="text-2xl" />
                </motion.div>
              </span>

              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                initial={{ x: "-100%" }}
                animate={isHovered ? { x: "100%" } : { x: "-100%" }}
                transition={{ duration: 0.8 }}
              />
            </motion.button>

            {/* Button particles */}
            {particles.map((particle) => (
              <motion.div
                key={particle}
                className="absolute w-1 h-1 bg-white rounded-full"
                initial={{
                  opacity: 0,
                  scale: 0,
                  x: 0,
                  y: 0
                }}
                animate={isHovered ? {
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  x: Math.random() * 200 - 100,
                  y: Math.random() * 100 - 50
                } : {}}
                transition={{
                  delay: particle * 0.02,
                  duration: 0.8,
                  ease: "easeOut"
                }}
                style={{
                  left: '50%',
                  top: '50%'
                }}
              />
            ))}
          </motion.div>

          {/* Additional info */}
          <motion.div
            variants={itemVariants}
            className="mt-12 sm:mt-16"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-3xl mx-auto">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-orange-100 shadow-lg"
              >
                <div className="flex items-center">
                  <MdCheckCircle className="text-green-500 text-2xl mr-3" />
                  <div className="text-left">
                    <div className="font-bold text-gray-900">24/7 Support</div>
                    <div className="text-sm text-gray-600">Always available</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-orange-100 shadow-lg"
              >
                <div className="flex items-center">
                  <MdTrendingUp className="text-orange-500 text-2xl mr-3" />
                  <div className="text-left">
                    <div className="font-bold text-gray-900">Fast Delivery</div>
                    <div className="text-sm text-gray-600">Quick turnaround</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center justify-center p-4 bg-white/80 backdrop-blur-sm rounded-xl border border-orange-100 shadow-lg"
              >
                <div className="flex items-center">
                  <MdWorkspacePremium className="text-yellow-500 text-2xl mr-3" />
                  <div className="text-left">
                    <div className="font-bold text-gray-900">Trusted Expertise</div>
                    <div className="text-sm text-gray-600">Consistent quality. </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating particles in background */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-gradient-to-r from-orange-300 to-amber-300 rounded-full"
          initial={{
            opacity: 0,
            y: Math.random() * 100,
            x: Math.random() * 100
          }}
          animate={{
            opacity: [0, 0.6, 0],
            y: [0, -Math.random() * 200 - 100],
            x: [0, Math.random() * 100 - 50]
          }}
          transition={{
            delay: i * 0.1,
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            left: `${Math.random() * 100}%`,
            top: '100%'
          }}
        />
      ))}

      {/* Animated stars */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute"
          style={{
            left: `${10 + i * 6}%`,
            top: `${20 + Math.random() * 60}%`
          }}
        >
          <motion.div
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 1, 0.3],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-orange-300"
          >
            <MdStar className="text-lg" />
          </motion.div>
        </motion.div>
      ))}
    </section>
  );
};

export default CTASection;