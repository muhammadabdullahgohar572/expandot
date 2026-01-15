"use client";

import React, { useState, ChangeEvent, FormEvent } from 'react';
import {
  MdPerson,
  MdEmail,
  MdPhone,
  MdSubject,
  MdMessage,
  MdLocationOn,
  MdAccessTime,
  MdCheckCircle,
  MdSend,
  MdError
} from 'react-icons/md';
import { motion, Variants } from 'framer-motion';

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: '',
    lastName: '',
    email:' ',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // First Name validation
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    } else if (formData.firstName.length < 2) {
      newErrors.firstName = 'Minimum 2 characters required';
    }

    // Last Name validation
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    } else if (formData.lastName.length < 2) {
      newErrors.lastName = 'Minimum 2 characters required';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    // Phone validation (optional but validate if provided)
    if (formData.phone.trim() && !/^[+]?[\d\s-]+$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }

    // Subject validation
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    } else if (formData.subject.length < 5) {
      newErrors.subject = 'Minimum 5 characters required';
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Minimum 10 characters required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleBlur = (fieldName: string) => {
    setTouched(prev => ({
      ...prev,
      [fieldName]: true
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {} as Record<string, boolean>);
    setTouched(allTouched);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Form submitted:', formData);

      // Show success message
      setSubmitSuccess(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
        setErrors({});
        setTouched({});
        setSubmitSuccess(false);
      }, 3000);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 md:py-20 overflow-hidden relative">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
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
            Contact <span className="text-orange-500">Us</span>
          </motion.h2>

          <motion.p variants={itemVariants} className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2 sm:px-4">
            Have questions? Were here to help. Send us a message and well respond as soon as possible.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="bg-gradient-to-br from-orange-50 to-white p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-orange-100">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                Contact Information
              </h3>

              <div className="space-y-4 sm:space-y-6">
                {/* Address */}
                <div className="flex items-start">
                  <div className="p-2 sm:p-3 rounded-lg bg-orange-100 text-orange-600 mr-3 sm:mr-4 flex-shrink-0">
                    <MdLocationOn className="text-lg sm:text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base mb-1">
                      Our Office
                    </h4>
                    <p className="text-gray-600 text-sm sm:text-base">
                      Office # 530 SEC 36-C Korangi, Karachi<br />
                      Pakistan
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start">
                  <div className="p-2 sm:p-3 rounded-lg bg-orange-100 text-orange-600 mr-3 sm:mr-4 flex-shrink-0">
                    <MdPhone className="text-lg sm:text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base mb-1">
                      Phone Number
                    </h4>
                    <p className="text-gray-600 text-sm sm:text-base">
                      +92 313 1191977<br />
                    </p>
                  </div>
                </div>

              </div>

              {/* Stats */}
              <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-orange-600">24/7</div>
                    <div className="text-gray-600 text-sm sm:text-base mt-1">Support</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-orange-600">1-2</div>
                    <div className="text-gray-600 text-sm sm:text-base mt-1">Hours Response</div>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ/Info */}
            <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-gray-200">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
                Quick Responses
              </h3>
              <ul className="space-y-3 sm:space-y-4">
                {[
                  "We typically respond within 1-2 business hours",
                  "Emergency support available 24/7",
                  "Dedicated account manager for enterprise clients",
                  "Free consultation for new projects"
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start"
                  >
                    <MdCheckCircle className="text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-sm sm:text-base">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg border border-gray-100"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
              Send Us a Message
            </h3>

            {submitSuccess ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-green-50 border border-green-200 rounded-xl p-6 sm:p-8 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-green-100 rounded-full mb-4 sm:mb-6">
                  <MdCheckCircle className="text-green-600 text-3xl sm:text-4xl" />
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                  Message Sent Successfully!
                </h4>
                <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6">
                  Thank you for contacting us. Well get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="text-orange-600 hover:text-orange-700 font-medium text-sm sm:text-base"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                {/* Name Fields - Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="flex items-center text-gray-700 font-medium mb-2 text-sm sm:text-base">
                      <MdPerson className="mr-2 text-orange-500" />
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      onBlur={() => handleBlur('firstName')}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.firstName && touched.firstName
                        ? 'border-red-300 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-orange-500'
                        } focus:outline-none focus:ring-2 focus:border-transparent transition-all text-sm sm:text-base`}
                      placeholder="John"
                    />
                    {errors.firstName && touched.firstName && (
                      <div className="flex items-center mt-1">
                        <MdError className="text-red-500 mr-1 text-sm" />
                        <p className="text-red-500 text-xs sm:text-sm">
                          {errors.firstName}
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="flex items-center text-gray-700 font-medium mb-2 text-sm sm:text-base">
                      <MdPerson className="mr-2 text-orange-500" />
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      onBlur={() => handleBlur('lastName')}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.lastName && touched.lastName
                        ? 'border-red-300 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-orange-500'
                        } focus:outline-none focus:ring-2 focus:border-transparent transition-all text-sm sm:text-base`}
                      placeholder="Doe"
                    />
                    {errors.lastName && touched.lastName && (
                      <div className="flex items-center mt-1">
                        <MdError className="text-red-500 mr-1 text-sm" />
                        <p className="text-red-500 text-xs sm:text-sm">
                          {errors.lastName}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Email & Phone - Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="flex items-center text-gray-700 font-medium mb-2 text-sm sm:text-base">
                      <MdEmail className="mr-2 text-orange-500" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={() => handleBlur('email')}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.email && touched.email
                        ? 'border-red-300 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-orange-500'
                        } focus:outline-none focus:ring-2 focus:border-transparent transition-all text-sm sm:text-base`}
                      placeholder="john@example.com"
                    />
                    {errors.email && touched.email && (
                      <div className="flex items-center mt-1">
                        <MdError className="text-red-500 mr-1 text-sm" />
                        <p className="text-red-500 text-xs sm:text-sm">
                          {errors.email}
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="flex items-center text-gray-700 font-medium mb-2 text-sm sm:text-base">
                      <MdPhone className="mr-2 text-orange-500" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onBlur={() => handleBlur('phone')}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.phone && touched.phone
                        ? 'border-red-300 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-orange-500'
                        } focus:outline-none focus:ring-2 focus:border-transparent transition-all text-sm sm:text-base`}
                      placeholder="+1 (555) 123-4567"
                    />
                    {errors.phone && touched.phone && (
                      <div className="flex items-center mt-1">
                        <MdError className="text-red-500 mr-1 text-sm" />
                        <p className="text-red-500 text-xs sm:text-sm">
                          {errors.phone}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Subject - Text Input */}
                <div>
                  <label className="flex items-center text-gray-700 font-medium mb-2 text-sm sm:text-base">
                    <MdSubject className="mr-2 text-orange-500" />
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={() => handleBlur('subject')}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.subject && touched.subject
                      ? 'border-red-300 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-orange-500'
                      } focus:outline-none focus:ring-2 focus:border-transparent transition-all text-sm sm:text-base`}
                    placeholder="What is this regarding?"
                  />
                  {errors.subject && touched.subject && (
                    <div className="flex items-center mt-1">
                      <MdError className="text-red-500 mr-1 text-sm" />
                      <p className="text-red-500 text-xs sm:text-sm">
                        {errors.subject}
                      </p>
                    </div>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="flex items-center text-gray-700 font-medium mb-2 text-sm sm:text-base">
                    <MdMessage className="mr-2 text-orange-500" />
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={() => handleBlur('message')}
                    rows={4}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.message && touched.message
                      ? 'border-red-300 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-orange-500'
                      } focus:outline-none focus:ring-2 focus:border-transparent transition-all text-sm sm:text-base`}
                    placeholder="How can we help you?"
                  />
                  {errors.message && touched.message && (
                    <div className="flex items-center mt-1">
                      <MdError className="text-red-500 mr-1 text-sm" />
                      <p className="text-red-500 text-xs sm:text-sm">
                        {errors.message}
                      </p>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`w-full flex items-center justify-center gap-2 px-6 py-3 sm:py-4 rounded-lg font-semibold text-white shadow-lg transition-all duration-300 ${isSubmitting
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600'
                      }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span className="text-sm sm:text-base">Sending...</span>
                      </>
                    ) : (
                      <>
                        <MdSend className="text-lg" />
                        <span className="text-sm sm:text-base">Send Message</span>
                      </>
                    )}
                  </motion.button>

                  <p className="text-gray-500 text-xs sm:text-sm mt-3 text-center">
                    * Required fields. We respect your privacy and will never share your information.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>

        {/* Map/Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-10 sm:mt-12 md:mt-16"
        >
          <div className="bg-gradient-to-r from-orange-50 to-white p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-orange-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full mb-4">
                  <MdEmail className="text-orange-600 text-xl sm:text-2xl" />
                </div>
                <h4 className="font-bold text-gray-900 text-sm sm:text-base mb-2">
                  Email Us
                </h4>
                <p className="text-gray-600 text-sm">
                  expandotofficial@gmail.com<br />
                </p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full mb-4">
                  <MdPhone className="text-orange-600 text-xl sm:text-2xl" />
                </div>
                <h4 className="font-bold text-gray-900 text-sm sm:text-base mb-2">
                  Call Us
                </h4>
                <p className="text-gray-600 text-sm">
                  +92 313 1191977<br />
                </p>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full mb-4">
                  <MdAccessTime className="text-orange-600 text-xl sm:text-2xl" />
                </div>
                <h4 className="font-bold text-gray-900 text-sm sm:text-base mb-2">
                  Response Time
                </h4>
                <p className="text-gray-600 text-sm">
                  Within 24 hours<br />
                  Emergency: 1-2 hours
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-40 h-40 sm:w-64 sm:h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-40 h-40 sm:w-64 sm:h-64 bg-amber-100 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl opacity-20 translate-x-1/4 translate-y-1/4" />
    </section>
  );
};

export default ContactSection;