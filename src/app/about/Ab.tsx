"use client";

import React, { useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import type { Variants } from "framer-motion";
import type { TargetAndTransition } from "framer-motion";
import {
  MdRocket,
  MdPeople,
  MdLayers,
  MdCheckCircle,
  MdArrowRight,
  MdStar,
  MdTrendingUp,
  MdWorkspaces
} from 'react-icons/md';

const AboutSection: React.FC = () => {

  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const successCount = 12;

  const stats = [
    {
      id: 1,
      icon: <MdRocket className="text-2xl sm:text-3xl md:text-4xl" />,
      value: 40,
      suffix: "+",
      label: "Projects Delivered",
      color: "from-orange-500 to-amber-500",
      gradient: "bg-gradient-to-r from-orange-500 to-amber-500"
    },
    {
      id: 2,
      icon: <MdPeople className="text-2xl sm:text-3xl md:text-4xl" />,
      value: 95,
      suffix: "%",
      label: "Client Satisfaction Rate",
      color: "from-amber-500 to-yellow-500",
      gradient: "bg-gradient-to-r from-amber-500 to-yellow-500"
    },
    {
      id: 3,
      icon: <MdLayers className="text-2xl sm:text-3xl md:text-4xl" />,
      value: "Agile",
      suffix: "",
      label: "Development Approach",
      color: "from-yellow-500 to-orange-400",
      gradient: "bg-gradient-to-r from-yellow-500 to-orange-400"
    },
    {
      id: 4,
      icon: <MdCheckCircle className="text-2xl sm:text-3xl md:text-4xl" />,
      value: "On-Time",
      suffix: "",
      label: "Project Delivery",
      color: "from-orange-400 to-orange-500",
      gradient: "bg-gradient-to-r from-orange-400 to-orange-500"
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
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

  const statCardVariants: Variants = {
    hidden: {
      y: 30,
      opacity: 0,
      rotateX: -10
    },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: "backOut"
      }
    })
  };

  const numberVariants: Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const floatingAnimation: TargetAndTransition = {
    y: [0, -15, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const pulseAnimation: TargetAndTransition = {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const rotateAnimation: TargetAndTransition = {
    rotate: [0, 360],
    transition: {
      duration: 20,
      repeat: Infinity,
      ease: "linear"
    }
  };

  useEffect(() => {
    controls.start("visible");
  }, [controls]);


  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-12 sm:py-16 md:py-24 overflow-hidden relative">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="text-center mb-10 sm:mb-12 md:mb-16"
      >
        <motion.div variants={itemVariants} className="inline-block mb-3 sm:mb-4">
          <span className="bg-orange-100 text-orange-600 text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
            Get In Touch
          </span>
        </motion.div>

        <motion.h2 variants={itemVariants} className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 px-2">
          <span className="text-orange-500">About</span>
        </motion.h2>


      </motion.div>
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center"
        >
          {/* Left Content */}
          <motion.div variants={itemVariants}>
            <motion.div
              className="mb-6 sm:mb-8"
              variants={itemVariants}
            >


              <motion.h2
                variants={itemVariants}
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6"
              >
                <motion.span
                  variants={itemVariants}
                  className="block"
                >
                  A Technology Partner Focused on Growth,
                </motion.span>
                <motion.span
                  variants={itemVariants}
                  className="block"
                > Quality, and Innovation
                </motion.span>
                <motion.span
                  variants={itemVariants}
                  className="block text-orange-500 mt-2 text-2xl sm:text-3xl md:text-4xl"
                >
                  Who We Are
                </motion.span>
              </motion.h2>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 sm:mb-10"
            >
              Expandot Technologies is a full-service software house delivering secure, scalable, and high-quality digital solutions for startups, SMEs, and enterprises. We specialize in turning complex business needs into efficient software products using modern technologies and agile practices. Our focus is on building long-term partnerships through transparency, reliability, and measurable results.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                variants={itemVariants}
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(249, 115, 22, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-4 rounded-lg font-semibold shadow-lg transition-all duration-300 text-base sm:text-lg flex items-center justify-center"
              >
                <motion.span
                  animate={pulseAnimation}
                  className="absolute -top-10 -left-10 w-20 h-20 bg-white opacity-20 rounded-full"
                />
                <span className="relative z-10">START A PROJECT</span>
                <MdArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />

                {/* Button shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
              </motion.button>

              <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-orange-500 border-2 border-orange-500 hover:bg-orange-50 px-8 py-4 rounded-lg font-semibold transition-all duration-300 text-base sm:text-lg flex items-center justify-center"
              >
                <MdStar className="mr-2" />
                View Our Work
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.id}
                custom={index}
                variants={statCardVariants}
                whileHover={{
                  scale: 1.05,
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="relative group"
              >
                <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  {/* Background gradient effect */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 ${stat.gradient} transition-opacity duration-500`} />

                  {/* Icon container with animation */}
                  <motion.div
                    animate={floatingAnimation}
                    className={`inline-flex p-3 sm:p-4 rounded-lg ${stat.gradient} text-white mb-4 relative z-10`}
                  >
                    {stat.icon}
                  </motion.div>

                  {/* Counter animation */}
                  <div className="mb-2 relative z-10">
                    <motion.span
                      key={stat.value}
                      variants={numberVariants}
                      initial="hidden"
                      animate="visible"
                      className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 block"
                    >
                      {stat.id === 4 ? successCount.toFixed(1) : stat.value}
                      <span className="text-orange-500">{stat.suffix}</span>
                    </motion.span>
                  </div>

                  <p className="text-gray-600 text-sm sm:text-base font-medium relative z-10">
                    {stat.label}
                  </p>

                  {/* Animated progress bar */}
                  <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden relative z-10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{
                        delay: index * 0.1 + 0.5,
                        duration: 1.5,
                        ease: "easeInOut"
                      }}
                      className={`h-full ${stat.gradient}`}
                    />
                  </div>

                  {/* Floating particles */}
                  {[1, 2, 3].map((particle) => (
                    <motion.div
                      key={particle}
                      className="absolute w-1 h-1 bg-orange-300 rounded-full"
                      initial={{
                        opacity: 0,
                        y: 0,
                        x: Math.random() * 100
                      }}
                      animate={{
                        opacity: [0, 1, 0],
                        y: -50,
                        x: Math.random() * 100
                      }}
                      transition={{
                        delay: particle * 0.3 + index * 0.2,
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear"
                      }}
                      style={{
                        left: `${10 + particle * 20}%`,
                        top: '80%'
                      }}
                    />
                  ))}
                </div>

                {/* Glow effect */}
                <div className={`absolute -inset-1 ${stat.gradient} rounded-xl sm:rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Additional Stats & Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-12 sm:mt-16 md:mt-20"
        >
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 sm:p-8 md:p-10 rounded-xl sm:rounded-2xl border border-orange-100 relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-32 h-32 bg-orange-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-500 rounded-full translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                className="text-center p-4"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg mb-4">
                  <MdWorkspaces className="text-orange-500 text-2xl" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  Technology-Driven Solutions
                </h4>
                <p className="text-gray-600 text-sm sm:text-base">
                  We leverage modern frameworks and tools to build secure, scalable, and future-ready software.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 }}
                className="text-center p-4"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg mb-4">
                  <MdTrendingUp className="text-amber-500 text-2xl" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  Operational Excellence
                </h4>
                <p className="text-gray-600 text-sm sm:text-base">
                  Reliable processes ensuring consistent quality and on-time delivery across all projects.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.6 }}
                className="text-center p-4"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full shadow-lg mb-4">
                  <MdStar className="text-yellow-500 text-2xl" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  Client-Centric Approach
                </h4>
                <p className="text-gray-600 text-sm sm:text-base">
                  Every solution is tailored to business goals, with clear communication and long-term support.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animated Decorative Elements */}
      <motion.div
        animate={rotateAnimation}
        className="absolute top-10 right-10 w-40 h-40 sm:w-64 sm:h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl opacity-20"
      />

      <motion.div
        animate={floatingAnimation}
        className="absolute bottom-20 left-10 w-32 h-32 sm:w-48 sm:h-48 bg-amber-100 rounded-full mix-blend-multiply filter blur-xl sm:blur-2xl opacity-20"
      />

      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360],
          transition: {
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-r from-orange-200 to-amber-200 rounded-full mix-blend-multiply filter blur-lg opacity-30"
      />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
          transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        className="absolute bottom-10 right-1/4 w-24 h-24 bg-gradient-to-r from-yellow-200 to-orange-200 rounded-full mix-blend-multiply filter blur-lg"
      />

      {/* Floating particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-orange-300 rounded-full"
          initial={{
            opacity: 0,
            y: Math.random() * 100,
            x: Math.random() * 100
          }}
          animate={{
            opacity: [0, 0.8, 0],
            y: [0, -100, -200],
            x: [0, Math.random() * 50 - 25, Math.random() * 100 - 50]
          }}
          transition={{
            delay: i * 0.3,
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            left: `${10 + i * 10}%`,
            top: '80%'
          }}
        />
      ))}
    </section>
  );
};

export default AboutSection;