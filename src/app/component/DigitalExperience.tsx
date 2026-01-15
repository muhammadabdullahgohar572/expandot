"use client"
import React, { useState, useEffect } from 'react';
import {
  ChevronRight,
  Star,
  TrendingUp,
  Users,
  Zap,
  Globe,
  Shield,
  BarChart,
  Building,
  Award,
  Target,
  Rocket,
  Cloud,
  Code,
  Smartphone,
  Palette
} from 'lucide-react';

const DigitalExperience = () => {
  const [animate, setAnimate] = useState(false);
  const [hoveredBox, setHoveredBox] = useState<number | null>(null);

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => setAnimate(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // Mock client logos - in a real app these would be actual client logos
  const clientLogos = [
    { id: 1, name: "TechCorp", icon: <Globe />, color: "bg-blue-50", hoverColor: "bg-blue-100" },
    { id: 2, name: "GlobalBank", icon: <Shield />, color: "bg-green-50", hoverColor: "bg-green-100" },
    { id: 3, name: "InnovateCo", icon: <BarChart />, color: "bg-purple-50", hoverColor: "bg-purple-100" },
    { id: 4, name: "FutureLabs", icon: <Zap />, color: "bg-yellow-50", hoverColor: "bg-yellow-100" },
    { id: 5, name: "MarketLeaders", icon: <TrendingUp />, color: "bg-pink-50", hoverColor: "bg-pink-100" },
    { id: 6, name: "TeamFirst", icon: <Users />, color: "bg-indigo-50", hoverColor: "bg-indigo-100" },
  ];

  // Stats data
  const stats = [
    { id: 1, value: "500+", label: "Clients Worldwide", icon: <Globe />, bgColor: "bg-gradient-to-r from-orange-50 to-orange-100" },
    { id: 2, value: "98%", label: "Client Retention", icon: <Star />, bgColor: "bg-gradient-to-r from-orange-50 to-yellow-100" },
    { id: 3, value: "10+", label: "Years Experience", icon: <Award />, bgColor: "bg-gradient-to-r from-yellow-50 to-orange-50" },
    { id: 4, value: "24/7", label: "Support", icon: <Users />, bgColor: "bg-gradient-to-r from-orange-50 to-red-50" },
  ];

  // Features with hover effects
  const features = [
    {
      id: 1,
      icon: <Rocket />,
      title: "Digital Transformation",
      description: "Comprehensive strategies to modernize your digital presence and operations.",
      bgColor: "bg-gradient-to-br from-orange-50 to-white",
      hoverColor: "bg-gradient-to-br from-orange-100 to-white"
    },
    {
      id: 2,
      icon: <Target />,
      title: "Growth Acceleration",
      description: "Data-driven approaches to rapidly scale your business and market reach.",
      bgColor: "bg-gradient-to-br from-yellow-50 to-white",
      hoverColor: "bg-gradient-to-br from-yellow-100 to-white"
    },
    {
      id: 3,
      icon: <Building />,
      title: "Client Success Focus",
      description: "Dedicated partnership model ensuring your goals become our priorities.",
      bgColor: "bg-gradient-to-br from-red-50 to-white",
      hoverColor: "bg-gradient-to-br from-red-100 to-white"
    },
    {
      id: 4,
      icon: <Cloud />,
      title: "Cloud Solutions",
      description: "Scalable and secure cloud infrastructure for your growing business needs.",
      bgColor: "bg-gradient-to-br from-blue-50 to-white",
      hoverColor: "bg-gradient-to-br from-blue-100 to-white"
    },
    {
      id: 5,
      icon: <Code />,
      title: "Custom Development",
      description: "Tailored software solutions that fit your unique business requirements.",
      bgColor: "bg-gradient-to-br from-purple-50 to-white",
      hoverColor: "bg-gradient-to-br from-purple-100 to-white"
    },
    {
      id: 6,
      icon: <Smartphone />,
      title: "Mobile Experiences",
      description: "Engaging mobile applications that connect you with your customers.",
      bgColor: "bg-gradient-to-br from-green-50 to-white",
      hoverColor: "bg-gradient-to-br from-green-100 to-white"
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-white to-orange-50 min-h-screen flex flex-col items-center justify-center p-4 md:p-8 lg:p-12 overflow-hidden">
      <div className="max-w-7xl w-full z-10">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center justify-center mb-4">
            <div className={`h-2 w-12 md:w-16 bg-gradient-to-r from-orange-400 to-orange-600 mr-3 md:mr-4 rounded-full ${animate ? 'scale-x-100' : 'scale-x-0'} transition-transform duration-1000 ease-out`}></div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 uppercase tracking-wider">
              Digital Experience
            </h2>
            <div className={`h-2 w-12 md:w-16 bg-gradient-to-r from-orange-600 to-orange-400 ml-3 md:ml-4 rounded-full ${animate ? 'scale-x-100' : 'scale-x-0'} transition-transform duration-1000 ease-out delay-300`}></div>
          </div>

          <p className="text-gray-700 text-base md:text-lg lg:text-xl mb-6 md:mb-8 max-w-3xl mx-auto font-medium">
            Trusted by top global companies and organizations
          </p>

          <div className="flex flex-wrap justify-center items-center gap-2 mb-8 md:mb-12">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className="h-5 w-5 md:h-6 md:w-6 text-orange-500 fill-orange-500"
              />
            ))}
            <span className="ml-2 text-gray-800 font-semibold text-sm md:text-base">Rated 5.0 by 200+ clients</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Left Column - Text Content */}
          <div className={`space-y-6 md:space-y-8 ${animate ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'} transition-all duration-700`}>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-snug md:leading-tight">
              From bold <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-700">start-ups</span> to big names, we accelerate growth through digital.
            </h1>

            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              Blue Fountain Media is proud of our clients  success and passionate about helping them accelerate growth through innovative digital solutions. We partner with organizations of all sizes to create transformative digital experiences.
            </p>



            {/* CTA Button */}
            <button className="group relative bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 hover:from-orange-600 hover:via-orange-700 hover:to-orange-600 text-white font-semibold py-3 md:py-4 px-6 md:px-8 rounded-xl flex items-center justify-center space-x-2 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl overflow-hidden">
              <span className="text-sm md:text-base lg:text-lg">LEARN MORE</span>
              <ChevronRight className="h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-2 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </button>
          </div>

          {/* Right Column - Client Logos & Stats */}
          <div className={`space-y-8 md:space-y-12 ${animate ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'} transition-all duration-700 delay-300`}>
            {/* Client Logos Grid */}
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8 text-center lg:text-left">
                Trusted by Industry Leaders
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6">
                {clientLogos.map((client, index) => (
                  <div
                    key={client.id}
                    className={`${client.color} border-2 border-gray-200 hover:border-orange-300 rounded-xl p-4 md:p-6 flex flex-col items-center justify-center transition-all duration-300 cursor-pointer transform ${hoveredBox === client.id + 10 ? 'scale-110 shadow-2xl z-10' : 'scale-100 hover:scale-105 shadow-lg hover:shadow-xl'} ${animate ? 'scale-100 opacity-100' : 'scale-0 opacity-0'} ${hoveredBox === client.id + 10 ? client.hoverColor : ''}`}
                    style={{ transitionDelay: `${index * 100 + 500}ms` }}
                    onMouseEnter={() => setHoveredBox(client.id + 10)}
                    onMouseLeave={() => setHoveredBox(null)}
                  >
                    <div className={`mb-2 md:mb-3 transition-all duration-300 ${hoveredBox === client.id + 10 ? 'text-orange-600 scale-125' : 'text-gray-700'}`}>
                      {React.cloneElement(client.icon, { className: "h-6 w-6 md:h-8 md:w-8" })}
                    </div>
                    <p className={`font-semibold text-center transition-all duration-300 ${hoveredBox === client.id + 10 ? 'text-gray-900 text-sm md:text-base' : 'text-gray-800 text-xs md:text-sm'}`}>{client.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8 text-center lg:text-left">
                Our Impact in Numbers
              </h3>
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {stats.map((stat, index) => (
                  <div
                    key={stat.id}
                    className={`${stat.bgColor} border-2 border-gray-200 hover:border-orange-400 rounded-xl p-4 md:p-5 transition-all duration-300 cursor-pointer transform ${hoveredBox === stat.id + 20 ? 'scale-110 shadow-2xl z-10' : 'scale-100 hover:scale-105 shadow-md hover:shadow-lg'} ${animate ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}
                    style={{ transitionDelay: `${index * 100 + 800}ms` }}
                    onMouseEnter={() => setHoveredBox(stat.id + 20)}
                    onMouseLeave={() => setHoveredBox(null)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-2xl md:text-3xl font-bold transition-all duration-300 ${hoveredBox === stat.id + 20 ? 'text-gray-900 scale-110' : 'text-gray-900'}`}>{stat.value}</span>
                      <div className={`transition-all duration-300 ${hoveredBox === stat.id + 20 ? 'text-orange-600 scale-125' : 'text-orange-500'}`}>
                        {React.cloneElement(stat.icon, { className: "h-4 w-4 md:h-5 md:w-5" })}
                      </div>
                    </div>
                    <p className={`transition-all duration-300 ${hoveredBox === stat.id + 20 ? 'text-gray-900 font-semibold text-xs md:text-sm' : 'text-gray-700 text-xs md:text-sm'}`}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Features Section */}
        <div className={`mb-12 md:mb-16 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'} transition-all duration-700 delay-500`}>
          <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-6 md:mb-8 text-center">
            Comprehensive Digital Solutions
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {features.slice(3).map((feature) => (
              <div
                key={feature.id}
                className={`p-4 md:p-5 rounded-xl border-2 border-gray-200 transition-all duration-300 cursor-pointer transform ${hoveredBox === feature.id + 30 ? 'scale-105 shadow-xl -translate-y-1 border-orange-300' : 'scale-100 shadow-md hover:shadow-lg hover:border-orange-200'} ${feature.bgColor} ${hoveredBox === feature.id + 30 ? feature.hoverColor : ''}`}
                onMouseEnter={() => setHoveredBox(feature.id + 30)}
                onMouseLeave={() => setHoveredBox(null)}
              >
                <div className="flex items-start space-x-3 md:space-x-4">
                  <div className={`p-2 md:p-3 rounded-full ${hoveredBox === feature.id + 30 ? 'bg-white shadow-md' : 'bg-white shadow-sm'} transition-all duration-300`}>
                    <div className={`${hoveredBox === feature.id + 30 ? 'text-orange-600' : 'text-gray-700'}`}>
                      {React.cloneElement(feature.icon, { className: "h-5 w-5 md:h-6 md:w-6" })}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm md:text-base lg:text-lg mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-xs md:text-sm">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>



        {/* Animated Background Elements */}
        <div className="absolute top-20 left-5 md:left-10 w-48 h-48 md:w-72 md:h-72 bg-gradient-to-r from-orange-200 to-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-5 md:right-10 w-48 h-48 md:w-72 md:h-72 bg-gradient-to-r from-yellow-100 to-orange-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>

        {/* Floating Elements Animation */}
        <div className={`absolute top-1/4 right-1/4 w-3 h-3 md:w-4 md:h-4 bg-orange-400 rounded-full ${animate ? 'animate-float' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}></div>
        <div className={`absolute bottom-1/3 left-1/3 w-2 h-2 md:w-3 md:h-3 bg-orange-300 rounded-full ${animate ? 'animate-float' : 'opacity-0'}`} style={{ animationDelay: '1.5s' }}></div>
        <div className={`absolute top-1/3 left-1/4 w-2 h-2 md:w-3 md:h-3 bg-yellow-400 rounded-full ${animate ? 'animate-float' : 'opacity-0'}`} style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Add custom styles for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-15px) translateX(5px);
          }
          66% {
            transform: translateY(5px) translateX(-5px);
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.05);
          }
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default DigitalExperience;