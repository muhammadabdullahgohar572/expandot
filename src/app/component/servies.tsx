"use client";

import React, { useState, useEffect, useRef } from 'react';
import {
  MdSmartphone,
  MdTrendingUp,
  MdShoppingCart,
  MdBrandingWatermark,
  MdDesignServices,
  MdCode,
  MdCheckCircle,
  MdArrowForward,
  MdMenu,
  MdClose
} from 'react-icons/md';
import { motion, useInView, useAnimation, Variants } from 'framer-motion';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  features: string[];
}

const ServicesSection: React.FC = () => {
  const [activeService, setActiveService] = useState<number>(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const controls = useAnimation();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const services: Service[] = [
    {
      id: 0,
      title: "Mobile App",
      description: "Build cross-platform and native apps for iOS and Android using Azure App Service.",
      icon: <MdSmartphone className="text-2xl sm:text-3xl" />,
      color: "from-orange-500 to-amber-500",
      features: ["iOS & Android", "Cross-platform", "Backend Integration", "App Store"]
    },
    {
      id: 1,
      title: "Strategy",
      description: "Digital transformation consultants guiding brands on their journey to success.",
      icon: <MdTrendingUp className="text-2xl sm:text-3xl" />,
      color: "from-amber-500 to-yellow-500",
      features: ["Digital Transformation", "Market Analysis", "Growth Strategy"]
    },
    {
      id: 2,
      title: "eCommerce",
      description: "Optimize your online presence to rank higher and boost sales.",
      icon: <MdShoppingCart className="text-2xl sm:text-3xl" />,
      color: "from-yellow-500 to-orange-400",
      features: ["Shopify/WordPress", "Payment Integration", "Inventory Management"]
    },
    {
      id: 3,
      title: "Branding",
      description: "Shape brand identity that tells your unique story and positions you in the market.",
      icon: <MdBrandingWatermark className="text-2xl sm:text-3xl" />,
      color: "from-orange-400 to-orange-500",
      features: ["Logo & Identity", "Brand Guidelines", "Visual Systems"]
    },
    {
      id: 4,
      title: "Experience Design",
      description: "Create persuasive brand experiences with brilliant, strategic design.",
      icon: <MdDesignServices className="text-2xl sm:text-3xl" />,
      color: "from-amber-400 to-orange-400",
      features: ["UI/UX Design", "User Research", "Prototyping"]
    },
    {
      id: 5,
      title: "Mobile Dev",
      description: "Technical excellence in mobile solutions across all platforms.",
      icon: <MdCode className="text-2xl sm:text-3xl" />,
      color: "from-orange-600 to-red-500",
      features: ["React Native", "Flutter", "Native iOS/Android"]
    }
  ];

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 10, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  const cardVariants:Variants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-8 sm:py-12 md:py-16 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header Section */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="text-center mb-8 sm:mb-12"
        >
          <motion.div variants={itemVariants} className="inline-block mb-3 sm:mb-4">
            <span className="bg-orange-100 text-orange-600 text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
              Our Services
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 px-2"
          >
            What We <span className="text-orange-500">Offer</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2 sm:px-4"
          >
            Comprehensive digital solutions designed to transform your business
          </motion.p>
        </motion.div>

        {/* Mobile Service Selection Dropdown */}
        <div className="mb-6 md:hidden">
          <div className="relative">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="w-full flex items-center justify-between bg-white border border-gray-300 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center">
                <div className={`p-2.5 rounded-lg bg-gradient-to-r ${services[activeService].color} text-white mr-3`}>
                  {services[activeService].icon}
                </div>
                <span className="font-semibold text-gray-900 text-sm sm:text-base">
                  {services[activeService].title}
                </span>
              </div>
              {isMobileMenuOpen ? (
                <MdClose className="text-gray-500 text-xl" />
              ) : (
                <MdMenu className="text-gray-500 text-xl" />
              )}
            </button>

            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-80 overflow-y-auto"
              >
                {services.map((service) => (
                  <button
                    key={service.id}
                    onClick={() => {
                      setActiveService(service.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 ${activeService === service.id ? 'bg-orange-50' : ''
                      }`}
                  >
                    <div className={`p-2.5 rounded-lg bg-gradient-to-r ${service.color} text-white mr-3`}>
                      {service.icon}
                    </div>
                    <span className="font-medium text-gray-900 text-sm sm:text-base">
                      {service.title}
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </div>

        {/* Services Grid - Desktop/Tablet */}
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{ scale: 1.02, y: -3 }}
              onClick={() => setActiveService(service.id)}
              className={`cursor-pointer group p-5 sm:p-6 rounded-xl border-2 transition-all duration-300 ${activeService === service.id
                ? `border-orange-500 bg-gradient-to-br from-orange-50 to-white shadow-lg`
                : 'border-gray-200 bg-white hover:border-orange-200 hover:shadow-md'
                }`}
            >
              <div className="flex items-center mb-3 sm:mb-4">
                <div className={`p-2.5 sm:p-3 rounded-lg bg-gradient-to-r ${service.color} text-white mr-3 sm:mr-4`}>
                  {service.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                  {service.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4 line-clamp-2">
                {service.description}
              </p>

              <div className="mb-3 sm:mb-4">
                {service.features.slice(0, 2).map((feature, idx) => (
                  <div key={idx} className="flex items-center mb-1.5 sm:mb-2">
                    <MdCheckCircle className="text-green-500 mr-2 flex-shrink-0 text-sm sm:text-base" />
                    <span className="text-xs sm:text-sm text-gray-700">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center text-orange-500 font-medium text-sm sm:text-base">
                <span>Learn More</span>
                <motion.div
                  animate={{ x: activeService === service.id ? 5 : 0 }}
                  transition={{
                    repeat: activeService === service.id ? Infinity : 0,
                    duration: 0.5
                  }}
                >
                  <MdArrowForward className="ml-2" />
                </motion.div>
              </div>

              {activeService === service.id && (
                <motion.div
                  layoutId="activeIndicator"
                  className="h-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mt-3 sm:mt-4"
                />
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Active Service Details */}
        <motion.div
          key={activeService}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-8 sm:mt-10 bg-white rounded-xl sm:rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
        >
          <div className="p-5 sm:p-6 md:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center mb-6 sm:mb-8">
              <div className={`p-3 sm:p-4 rounded-lg sm:rounded-xl bg-gradient-to-r ${services[activeService].color} text-white mr-4 sm:mr-6 mb-4 sm:mb-0`}>
                {services[activeService].icon}
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
                  {services[activeService].title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  Comprehensive solutions for your business needs
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              <div>
                <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                  Overview
                </h4>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {services[activeService].description}
                </p>

                <div className="mt-6 sm:mt-8">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
                  >
                    Get Started Now
                  </motion.button>
                </div>
              </div>

              <div>
                <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                  Key Features
                </h4>
                <div className="space-y-2 sm:space-y-3">
                  {services[activeService].features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors duration-300"
                    >
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-orange-100 flex items-center justify-center mr-3 flex-shrink-0">
                        <span className="text-orange-600 font-bold text-sm">
                          {index + 1}
                        </span>
                      </div>
                      <span className="text-gray-700 text-sm sm:text-base">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Navigation Dots */}
        <div className="flex justify-center mt-6 sm:mt-8 space-x-1.5 sm:space-x-2">
          {services.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveService(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${activeService === index
                ? 'bg-orange-500 w-6 sm:w-8'
                : 'bg-gray-300 hover:bg-gray-400'
                }`}
              aria-label={`Go to service ${index + 1}`}
            />
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-10 sm:mt-12 md:mt-16"
        >
          <div className="inline-block p-0.5 sm:p-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl sm:rounded-2xl">
            <div className="bg-white rounded-lg sm:rounded-xl p-6 sm:p-8 md:p-10">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                Ready to Transform Your Business?
              </h3>
              <p className="text-gray-600 mb-6 sm:mb-8 text-sm sm:text-base max-w-2xl mx-auto px-2">
                Lets discuss how our services can help you achieve your goals
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
                >
                  Schedule a Call
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-white text-orange-500 border border-orange-500 hover:bg-orange-50 px-6 sm:px-8 py-3 rounded-lg font-semibold transition-all duration-300 text-sm sm:text-base"
                >
                  View Case Studies
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-0 w-40 h-40 sm:w-72 sm:h-72 bg-orange-100 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl opacity-20 animate-pulse" />
      <div className="absolute bottom-10 right-0 w-40 h-40 sm:w-72 sm:h-72 bg-amber-100 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl opacity-20 animate-pulse delay-1000" />
    </section>
  );
};

export default ServicesSection;