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
  Award,
  Rocket,
  Target,
  Code,
  Smartphone,
  Palette,
  BarChart,
  Cloud,
  Building,
  Eye,
  Users as UsersIcon,
  CheckCircle
} from 'lucide-react';

const TestimonialSection = () => {
  const [animate, setAnimate] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Company logos data
  const companies = [
    { id: 1, name: "TechCorp", logo: "TC", color: "from-blue-400 to-cyan-400" },
    { id: 2, name: "GlobalBank", logo: "GB", color: "from-green-400 to-emerald-400" },
    { id: 3, name: "InnovateCo", logo: "IC", color: "from-purple-400 to-violet-400" },
    { id: 4, name: "FutureLabs", logo: "FL", color: "from-orange-400 to-red-400" },
    { id: 5, name: "MarketLeaders", logo: "ML", color: "from-yellow-400 to-amber-400" },
    { id: 6, name: "TeamFirst", logo: "TF", color: "from-pink-400 to-rose-400" },
  ];

  // Stats data
  const stats = [
    { id: 1, value: "500+", label: "Global Clients", icon: Globe, delay: 0 },
    { id: 2, value: "98%", label: "Retention Rate", icon: Star, delay: 100 },
    { id: 3, value: "10+", label: "Years Experience", icon: Award, delay: 200 },
    { id: 4, value: "24/7", label: "Dedicated Support", icon: UsersIcon, delay: 300 },
  ];

  // Services data
  const services = [
    { id: 1, icon: Rocket, title: "Digital Strategy", description: "Comprehensive digital transformation plans" },
    { id: 2, icon: Code, title: "Web Development", description: "Custom websites and applications" },
    { id: 3, icon: Smartphone, title: "Mobile Solutions", description: "iOS and Android applications" },
    { id: 4, icon: BarChart, title: "Data Analytics", description: "Insights-driven business decisions" },
    { id: 5, icon: Palette, title: "UI/UX Design", description: "User-centered design solutions" },
    { id: 6, icon: Cloud, title: "Cloud Services", description: "Scalable cloud infrastructure" },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-white to-orange-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute -top-40 -right-40 w-80 h-80 bg-orange-100 rounded-full blur-3xl transition-all duration-1000 ${animate ? 'opacity-40' : 'opacity-0'}`}></div>
        <div className={`absolute -bottom-40 -left-40 w-80 h-80 bg-amber-100 rounded-full blur-3xl transition-all duration-1000 delay-300 ${animate ? 'opacity-40' : 'opacity-0'}`}></div>
        <div className={`absolute top-1/2 left-1/4 w-64 h-64 bg-yellow-100 rounded-full blur-3xl transition-all duration-1000 delay-500 ${animate ? 'opacity-30' : 'opacity-0'}`}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
       

       

        {/* Services Section */}
        <div className={`transition-all duration-700 delay-500 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Digital Services</h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.id}
                  className={`group bg-white rounded-2xl p-6 border-2 border-gray-100 hover:border-orange-300 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform ${
                    hoveredItem === service.id + 50 ? 'scale-105 -translate-y-3' : 'hover:-translate-y-2'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                  onMouseEnter={() => setHoveredItem(service.id + 50)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <div className="flex flex-col h-full">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center mb-5 transition-transform duration-300 ${hoveredItem === service.id + 50 ? 'scale-110 rotate-6' : 'group-hover:scale-110'}`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 text-lg mb-3">{service.title}</h4>
                    <p className="text-gray-700 mb-6 flex-grow">{service.description}</p>
                    <div className="flex items-center text-orange-600 font-medium">
                      <span>Learn more</span>
                      <ChevronRight className={`w-4 h-4 ml-1 transition-transform duration-300 ${hoveredItem === service.id + 50 ? 'translate-x-2' : ''}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Testimonial/Quote Section */}
        <div className={`mt-16 md:mt-24 text-center max-w-3xl mx-auto transition-all duration-700 delay-700 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="relative">
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-100 to-amber-100 flex items-center justify-center">
                <Eye className="w-6 h-6 text-orange-600" />
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 md:p-10 border-2 border-orange-100 shadow-lg">
              <p className="text-xl md:text-2xl text-gray-900 font-medium italic mb-6">
                Blue Fountain Media transformed our digital presence and helped us achieve 300% growth in just 18 months. Their expertise in digital strategy is unmatched.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold">
                  JD
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">John Davidson</div>
                  <div className="text-gray-700">CEO, InnovateCo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;