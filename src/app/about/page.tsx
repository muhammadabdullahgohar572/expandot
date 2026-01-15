"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion';
import type { Variants } from "framer-motion";
import type { TargetAndTransition } from "framer-motion";
import {
    MdArrowBackIos,
    MdArrowForwardIos,
    MdDesignServices,
    MdCode,
    MdTrendingUp,
    MdCheckCircle,
    MdPerson
} from 'react-icons/md';
import AboutSection from './Ab';
import CTASection from './preview';

interface TeamMember {
    id: number;
    name: string;
    position: string;
    description?: string;
    color: string;
    icon: React.ReactNode;
    expertise: string[];
    imageUrl?: string;
}

const TeamSection: React.FC = () => {
    const [activeMember, setActiveMember] = useState<number>(0);
    const [autoPlay, setAutoPlay] = useState(true);
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });
    const controls = useAnimation();

    const teamMembers: TeamMember[] = [
        {
            id: 1,
            name: "Claudia Aria",
            position: "Senior Developer",
            description: "Expert in full-stack development with 8+ years of experience in building scalable web applications and leading development teams.",
            color: "from-orange-500 to-amber-500",
            icon: <MdCode className="text-3xl sm:text-4xl" />,
            expertise: ["React/Next.js", "Node.js", "TypeScript", "AWS", "CI/CD"],
            imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"

        },
        {
            id: 2,
            name: "Erik Franke",
            position: "Consultation",
            description: "Strategic consultant with expertise in digital transformation and business growth strategies across multiple industries.",
            color: "from-amber-500 to-yellow-500",
            icon: <MdTrendingUp className="text-3xl sm:text-4xl" />,
            expertise: ["Digital Strategy", "Market Analysis", "Growth Planning", "Risk Management"],
            imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            id: 3,
            name: "Lena Courntey",
            position: "Senior Designer",
            description: "Creative designer specializing in UI/UX design, brand identity, and creating engaging digital experiences that convert.",
            color: "from-yellow-500 to-orange-400",
            icon: <MdDesignServices className="text-3xl sm:text-4xl" />,
            expertise: ["UI/UX Design", "Brand Identity", "Prototyping", "Design Systems"],
            imageUrl: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        },
        {
            id: 4,
            name: "Michael Chen",
            position: "Project Manager",
            description: "Experienced project manager specializing in agile methodologies and delivering complex digital projects on time and within budget.",
            color: "from-orange-400 to-orange-500",
            icon: <MdPerson className="text-3xl sm:text-4xl" />,
            expertise: ["Agile/Scrum", "Team Leadership", "Budget Management", "Client Relations"],
            imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
        }
    ];

    useEffect(() => {
        if (isInView) {
            controls.start("visible");
        }
    }, [isInView, controls]);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (autoPlay) {
            interval = setInterval(() => {
                setActiveMember((prev) => (prev + 1) % teamMembers.length);
            }, 4000);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [autoPlay, teamMembers.length]);

    const handleNext = () => {
        setAutoPlay(false);
        setActiveMember((prev) => (prev + 1) % teamMembers.length);
        setTimeout(() => setAutoPlay(true), 5000);
    };

    const handlePrev = () => {
        setAutoPlay(false);
        setActiveMember((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
        setTimeout(() => setAutoPlay(true), 5000);
    };

    const containerVariants: Variants = {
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
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    const cardVariants: Variants = {
        hidden: { scale: 0.9, opacity: 0, rotateY: -10 },
        visible: {
            scale: 1,
            opacity: 1,
            rotateY: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    const imageVariants: Variants = {
        hidden: { scale: 1.1, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    const floatingAnimation: TargetAndTransition = {
        y: [0, -10, 0],
        transition: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
        }
    };

    return (
        <>
            <AboutSection />

            <section className="bg-gradient-to-b from-gray-50 to-white py-12 sm:py-16 md:py-20 overflow-hidden relative">
                <div className="container mx-auto px-4 sm:px-6">
                    <motion.div
                        ref={ref}
                        initial="hidden"
                        animate={controls}
                        variants={containerVariants}
                        className="text-center mb-10 sm:mb-12 md:mb-16"
                    >
                        <motion.div variants={itemVariants} className="inline-block mb-3 sm:mb-4">
                            <span className="bg-orange-100 text-orange-600 text-xs sm:text-sm font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full">
                                NOT JUST A GROUP OF PEOPLE
                            </span>
                        </motion.div>

                        <motion.h2 variants={itemVariants} className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 px-2">
                            Leading the best <span className="text-orange-500">marketing team.</span>
                        </motion.h2>

                        <motion.p variants={itemVariants} className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2 sm:px-4">
                            Meet our expert team dedicated to delivering exceptional results
                        </motion.p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
                        {/* Team Member Cards Grid */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={containerVariants}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                        >
                            {teamMembers.map((member, index) => (
                                <motion.div
                                    key={member.id}
                                    variants={cardVariants}
                                    whileHover={{
                                        scale: 1.05,
                                        y: -8,
                                        transition: { duration: 0.3 }
                                    }}
                                    onClick={() => {
                                        setActiveMember(index);
                                        setAutoPlay(false);
                                        setTimeout(() => setAutoPlay(true), 5000);
                                    }}
                                    className={`cursor-pointer group p-6 rounded-xl sm:rounded-2xl border-2 transition-all duration-300 ${activeMember === index
                                        ? `border-orange-500 bg-gradient-to-br from-orange-50 to-white shadow-xl`
                                        : 'border-gray-200 bg-white hover:border-orange-200 hover:shadow-lg'
                                        }`}
                                >
                                    <div className="flex items-center mb-4">
                                        <div className={`p-3 rounded-lg bg-gradient-to-r ${member.color} text-white mr-4`}>
                                            {member.icon}
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                                                {member.name}
                                            </h3>
                                            <p className="text-gray-600 text-sm sm:text-base">
                                                {member.position}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        {member.expertise.slice(0, 3).map((skill, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: idx * 0.1 }}
                                                className="flex items-center"
                                            >
                                                <MdCheckCircle className="text-orange-500 mr-2 flex-shrink-0" />
                                                <span className="text-gray-700 text-sm">{skill}</span>
                                            </motion.div>
                                        ))}
                                    </div>

                                    {activeMember === index && (
                                        <motion.div
                                            layoutId="activeIndicator"
                                            className="h-1 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mt-4"
                                        />
                                    )}
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Active Team Member Details */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeMember}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.5 }}
                                className="bg-white rounded-xl sm:rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
                            >
                                <div className="p-6 sm:p-8">
                                    <div className="flex flex-col sm:flex-row items-center sm:items-start mb-6 sm:mb-8">
                                        {/* Profile Image with Animation */}
                                        <motion.div
                                            animate={floatingAnimation}
                                            className="relative mb-4 sm:mb-0 sm:mr-6"
                                        >
                                            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-white shadow-lg">
                                                <motion.div
                                                    variants={imageVariants}
                                                    initial="hidden"
                                                    animate="visible"
                                                    className="w-full h-full bg-gradient-to-r from-orange-400 to-amber-400 flex items-center justify-center"
                                                >
                                                    {teamMembers[activeMember].imageUrl ? (
                                                        <img
                                                            src={teamMembers[activeMember].imageUrl}
                                                            alt={teamMembers[activeMember].name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <span className="text-white text-3xl font-bold">
                                                            {teamMembers[activeMember].name.charAt(0)}
                                                        </span>
                                                    )}
                                                </motion.div>
                                            </div>

                                            {/* Animated Badge */}
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ delay: 0.3, type: "spring" }}
                                                className={`absolute -bottom-2 -right-2 p-2 rounded-full bg-gradient-to-r ${teamMembers[activeMember].color} text-white shadow-lg`}
                                            >
                                                {teamMembers[activeMember].icon}
                                            </motion.div>
                                        </motion.div>

                                        <div className="text-center sm:text-left">
                                            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
                                                {teamMembers[activeMember].name}
                                            </h3>
                                            <div className={`inline-block px-4 py-1 rounded-full bg-gradient-to-r ${teamMembers[activeMember].color} text-white text-sm sm:text-base font-semibold mb-3`}>
                                                {teamMembers[activeMember].position}
                                            </div>
                                            <p className="text-gray-600 text-sm sm:text-base">
                                                {teamMembers[activeMember].description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Expertise Section */}
                                    <div>
                                        <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
                                            Expertise
                                        </h4>
                                        <div className="flex flex-wrap gap-2 sm:gap-3">
                                            {teamMembers[activeMember].expertise.map((skill, index) => (
                                                <motion.span
                                                    key={index}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: index * 0.1 }}
                                                    className="px-3 sm:px-4 py-1.5 sm:py-2 bg-orange-50 text-orange-600 rounded-full text-xs sm:text-sm font-medium hover:bg-orange-100 transition-colors duration-300"
                                                >
                                                    {skill}
                                                </motion.span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Stats */}
                                    <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-200">
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                            {[
                                                { label: "Projects", value: "120+" },
                                                { label: "Clients", value: "85+" },
                                                { label: "Years", value: "8+" },
                                                { label: "Rating", value: "4.9" }
                                            ].map((stat, index) => (
                                                <motion.div
                                                    key={index}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: 0.2 + index * 0.1 }}
                                                    className="text-center"
                                                >
                                                    <div className="text-xl sm:text-2xl font-bold text-gray-900">
                                                        {stat.value}
                                                    </div>
                                                    <div className="text-gray-600 text-xs sm:text-sm">
                                                        {stat.label}
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Navigation Controls */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center justify-center mt-8 sm:mt-10 space-x-4"
                    >
                        <button
                            onClick={handlePrev}
                            className="p-2 sm:p-3 rounded-full bg-white border border-gray-300 hover:bg-orange-50 hover:border-orange-300 transition-all duration-300 shadow-sm"
                            aria-label="Previous team member"
                        >
                            <MdArrowBackIos className="text-gray-600 hover:text-orange-600" />
                        </button>

                        {/* Navigation Dots */}
                        <div className="flex space-x-2">
                            {teamMembers.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => {
                                        setActiveMember(index);
                                        setAutoPlay(false);
                                        setTimeout(() => setAutoPlay(true), 5000);
                                    }}
                                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${activeMember === index
                                        ? 'bg-orange-500 w-6 sm:w-8'
                                        : 'bg-gray-300 hover:bg-gray-400'
                                        }`}
                                    aria-label={`Go to team member ${index + 1}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={handleNext}
                            className="p-2 sm:p-3 rounded-full bg-white border border-gray-300 hover:bg-orange-50 hover:border-orange-300 transition-all duration-300 shadow-sm"
                            aria-label="Next team member"
                        >
                            <MdArrowForwardIos className="text-gray-600 hover:text-orange-600" />
                        </button>
                    </motion.div>

                    {/* Auto-play Toggle */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7 }}
                        className="flex items-center justify-center mt-4"
                    >
                        <button
                            onClick={() => setAutoPlay(!autoPlay)}
                            className="flex items-center text-gray-600 hover:text-orange-600 transition-colors text-sm"
                        >
                            <div className={`w-10 h-5 rounded-full mr-2 relative ${autoPlay ? 'bg-orange-500' : 'bg-gray-300'}`}>
                                <motion.div
                                    animate={{ x: autoPlay ? 20 : 0 }}
                                    transition={{ type: "spring" }}
                                    className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 shadow"
                                />
                            </div>
                            Auto-play {autoPlay ? 'ON' : 'OFF'}
                        </button>
                    </motion.div>
                </div>

                {/* Decorative Elements */}
                <motion.div
                    animate={{
                        rotate: 360,
                        transition: {
                            duration: 20,
                            repeat: Infinity,
                            ease: "linear"
                        }
                    }}
                    className="absolute top-10 left-10 w-40 h-40 sm:w-64 sm:h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl opacity-20"
                />
                <motion.div
                    animate={{
                        rotate: -360,
                        transition: {
                            duration: 25,
                            repeat: Infinity,
                            ease: "linear"
                        }
                    }}
                    className="absolute bottom-10 right-10 w-40 h-40 sm:w-64 sm:h-64 bg-amber-100 rounded-full mix-blend-multiply filter blur-2xl sm:blur-3xl opacity-20"
                />
            </section>

            <CTASection />
        </>

    );
};

export default TeamSection;