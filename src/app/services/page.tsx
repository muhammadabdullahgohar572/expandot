"use client"
import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Filter,
  TrendingUp,
  Globe,
  Smartphone,
  Palette,
  Cpu,
  Shield,
  Target,
  Zap,
  Code,
  BarChart,
  Cloud,
  Rocket,
  Users,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  Clock,
  Heart,
  FileText,
  Laptop,
  Brain,
  Lock,
  LineChart,
  Smartphone as Mobile,
  Layers,
  Server,
  Database,
  Network,
  UserCheck,
  Bot,
  Sparkles,
  BrainCircuit,
  ShieldCheck,
  Scan,
  Fingerprint,
  Key,
  Search as SearchIcon,
  Megaphone,
  MousePointerClick,
  Mail,
  PenTool,
  Camera,
  Video as VideoIcon,
  Type,
  Layout,
  Film,
  AlertCircle,
  Link,
  Image as ImageIcon,
  Trophy,
  Calendar
} from 'lucide-react';

const ServicesPage = () => {
  const [activeService, setActiveService] = useState('digital-marketing');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState<Array<{ id: number, x: number, y: number, size: number, speed: number }>>([]);

  // Initialize particles
  useEffect(() => {
    const newParticles = [];
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 2 + 0.5
      });
    }
    setParticles(newParticles);
  }, []);

  // Mouse move effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // All services data
  const services = {
    'digital-marketing': {
      title: 'Digital Marketing',
      icon: TrendingUp,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-gradient-to-br from-purple-50 to-pink-50',
      description: 'Comprehensive digital marketing strategies to boost your online presence and drive growth.',
      features: [
        { icon: SearchIcon, title: 'SEO Optimization', description: 'Rank higher on search engines' },
        { icon: Megaphone, title: 'Social Media Marketing', description: 'Engage your audience effectively' },
        { icon: MousePointerClick, title: 'PPC Campaigns', description: 'Targeted advertising solutions' },
        { icon: Mail, title: 'Email Marketing', description: 'Convert leads into customers' },
        { icon: BarChart, title: 'Analytics & Reporting', description: 'Data-driven decision making' },
        { icon: VideoIcon, title: 'Content Marketing', description: 'Valuable content creation' }
      ],
      stats: [
        { value: '300%', label: 'Average ROI Increase' },
        { value: '24/7', label: 'Campaign Monitoring' },
        { value: '90%', label: 'Client Satisfaction' }
      ],
      animation: 'floating'
    },
    'web-development': {
      title: 'Web Development',
      icon: Code,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-gradient-to-br from-blue-50 to-cyan-50',
      description: 'Modern, responsive, and high-performance websites built with cutting-edge technologies.',
      features: [
        { icon: Laptop, title: 'Responsive Design', description: 'Works on all devices' },
        { icon: Zap, title: 'Fast Performance', description: 'Lightning-fast loading times' },
        { icon: Shield, title: 'Secure & Protected', description: 'Enterprise-grade security' },
        { icon: Cloud, title: 'Cloud Hosting', description: 'Scalable cloud solutions' },
        { icon: Layers, title: 'Modern Frameworks', description: 'React, Next.js, Vue.js' },
        { icon: Server, title: 'Backend Development', description: 'Node.js, Python, PHP' }
      ],
      stats: [
        { value: '<2s', label: 'Page Load Time' },
        { value: '100%', label: 'Mobile Responsive' },
        { value: '99.9%', label: 'Uptime Guarantee' }
      ],
      animation: 'pulse'
    },
    'app-development': {
      title: 'Mobile App Development',
      icon: Smartphone,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-gradient-to-br from-green-50 to-emerald-50',
      description: 'Native and cross-platform mobile applications for iOS and Android platforms.',
      features: [
        { icon: Mobile, title: 'iOS & Android', description: 'Native app development' },
        { icon: Zap, title: 'React Native', description: 'Cross-platform solutions' },
        { icon: ShieldCheck, title: 'App Security', description: 'Secure authentication' },
        { icon: Cloud, title: 'Cloud Integration', description: 'Real-time sync' },
        { icon: Database, title: 'Offline Support', description: 'Work without internet' },
        { icon: BarChart, title: 'App Analytics', description: 'User behavior tracking' }
      ],
      stats: [
        { value: '50k+', label: 'App Downloads' },
        { value: '4.8★', label: 'Store Rating' },
        { value: '24h', label: 'Support Response' }
      ],
      animation: 'bounce'
    },
    'graphic-design': {
      title: 'Graphic Design',
      icon: Palette,
      color: 'from-pink-500 to-rose-500',
      bgColor: 'bg-gradient-to-br from-pink-50 to-rose-50',
      description: 'Visually stunning designs that communicate your brand message effectively.',
      features: [
        { icon: PenTool, title: 'Logo Design', description: 'Memorable brand identity' },
        { icon: ImageIcon, title: 'UI/UX Design', description: 'User-centered interfaces' },
        { icon: Type, title: 'Typography', description: 'Beautiful type systems' },
        { icon: Camera, title: 'Photo Editing', description: 'Professional retouching' },
        { icon: Film, title: 'Motion Graphics', description: 'Animated visuals' },
        { icon: Layout, title: 'Print Design', description: 'Brochures, banners, more' }
      ],
      stats: [
        { value: '500+', label: 'Designs Created' },
        { value: '98%', label: 'Client Approval' },
        { value: '48h', label: 'Fast Delivery' }
      ],
      animation: 'rotate'
    },
    'ai-development': {
      title: 'AI Development',
      icon: Brain,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-gradient-to-br from-orange-50 to-red-50',
      description: 'Custom AI solutions and machine learning models for intelligent automation.',
      features: [
        { icon: BrainCircuit, title: 'Machine Learning', description: 'Predictive models' },
        { icon: Bot, title: 'Chatbots', description: 'Intelligent conversations' },
        { icon: Sparkles, title: 'Natural Language', description: 'Text analysis & generation' },
        { icon: Network, title: 'Neural Networks', description: 'Deep learning solutions' },
        { icon: BarChart, title: 'Data Science', description: 'Insights from data' },
        { icon: Cpu, title: 'Computer Vision', description: 'Image recognition' }
      ],
      stats: [
        { value: '95%', label: 'Accuracy Rate' },
        { value: '10x', label: 'Process Efficiency' },
        { value: '24/7', label: 'AI Automation' }
      ],
      animation: 'glow'
    },
    'ai-agents': {
      title: 'AI Agents',
      icon: Bot,
      color: 'from-indigo-500 to-violet-500',
      bgColor: 'bg-gradient-to-br from-indigo-50 to-violet-50',
      description: 'Autonomous AI agents that handle complex tasks and decision-making processes.',
      features: [
        { icon: UserCheck, title: 'Virtual Assistants', description: 'Smart task management' },
        { icon: Network, title: 'Multi-Agent Systems', description: 'Collaborative AI agents' },
        { icon: Brain, title: 'Cognitive AI', description: 'Reasoning and planning' },
        { icon: Zap, title: 'Real-time Processing', description: 'Instant decision making' },
        { icon: Cloud, title: 'Cloud AI', description: 'Scalable agent deployment' },
        { icon: Shield, title: 'Secure Agents', description: 'Protected AI operations' }
      ],
      stats: [
        { value: '100+', label: 'Tasks Automated' },
        { value: '99%', label: 'Success Rate' },
        { value: '0ms', label: 'Response Time' }
      ],
      animation: 'float'
    },
    'cybersecurity': {
      title: 'Cybersecurity',
      icon: Shield,
      color: 'from-gray-700 to-gray-900',
      bgColor: 'bg-gradient-to-br from-gray-50 to-gray-100',
      description: 'Comprehensive security solutions to protect your digital assets from threats.',
      features: [
        { icon: Lock, title: 'Data Encryption', description: 'Military-grade protection' },
        { icon: Scan, title: 'Threat Detection', description: 'Real-time monitoring' },
        { icon: Fingerprint, title: 'Biometric Security', description: 'Advanced authentication' },
        { icon: Key, title: 'Access Control', description: 'Role-based permissions' },
        { icon: Network, title: 'Network Security', description: 'Firewalls & VPNs' },
        { icon: AlertCircle, title: 'Incident Response', description: '24/7 security team' }
      ],
      stats: [
        { value: '100%', label: 'Threat Prevention' },
        { value: '24/7', label: 'Security Monitoring' },
        { value: '15min', label: 'Response Time' }
      ],
      animation: 'shake'
    },
    'seo-services': {
      title: 'SEO Services',
      icon: Target,
      color: 'from-amber-500 to-yellow-500',
      bgColor: 'bg-gradient-to-br from-amber-50 to-yellow-50',
      description: 'Search engine optimization strategies to increase organic traffic and visibility.',
      features: [
        { icon: Search, title: 'Keyword Research', description: 'Target right keywords' },
        { icon: LineChart, title: 'Rank Tracking', description: 'Monitor positions' },
        { icon: FileText, title: 'Content Optimization', description: 'SEO-friendly content' },
        { icon: Link, title: 'Link Building', description: 'Quality backlinks' },
        { icon: Globe, title: 'Local SEO', description: 'Local search visibility' },
        { icon: BarChart, title: 'SEO Analytics', description: 'Performance tracking' }
      ],
      stats: [
        { value: '#1', label: 'Google Rankings' },
        { value: '500%', label: 'Traffic Increase' },
        { value: '90%', label: 'Client Retention' }
      ],
      animation: 'slide'
    }
  };

  const filteredServices = Object.entries(services).filter(([key, service]) =>
    service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    service.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-orange-50/30 to-white overflow-hidden" ref={containerRef}>
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Mouse follower */}
        <div
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-20 transition-all duration-300 ease-out"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(249,115,22,0.4) 0%, rgba(251,146,60,0.2) 50%, transparent 70%)'
          }}
        />

        {/* Animated particles */}
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-gradient-to-r from-orange-400 to-amber-400 opacity-20"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `float ${10 / particle.speed}s ease-in-out infinite`,
              animationDelay: `${particle.id * 0.1}s`
            }}
          />
        ))}

        {/* Floating shapes */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full opacity-5 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-32 right-10 w-80 h-80 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full opacity-5 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full opacity-5 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 z-50 transition-all duration-300"
        style={{ width: `${scrollProgress}%` }} />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 font-semibold text-sm uppercase tracking-wider mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Premium Services
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600">
                Transformative
              </span>
              <br />
              <span className="relative">
                Digital Solutions
                <div className="absolute -bottom-2 left-0 w-full h-3 bg-gradient-to-r from-orange-200 to-amber-200 opacity-50 rounded-full" />
              </span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-10">
              Cutting-edge services designed to accelerate your digital transformation journey
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative mb-12">
              <div className="relative">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search services..."
                  className="w-full pl-14 pr-6 py-4 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl focus:ring-3 focus:ring-orange-500/30 focus:border-orange-500 shadow-lg transition-all duration-300"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <Filter className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Service Categories Navigation */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {Object.entries(services).map(([key, service]) => {
              const Icon = service.icon;
              return (
                <button
                  key={key}
                  onClick={() => setActiveService(key)}
                  className={`group relative px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${activeService === key
                    ? `bg-gradient-to-r ${service.color} text-white shadow-xl`
                    : 'bg-white/80 backdrop-blur-sm text-gray-700 border border-gray-200 hover:border-orange-300 hover:shadow-lg'
                    }`}
                >
                  <div className="flex items-center">
                    <Icon className={`w-5 h-5 mr-3 ${activeService === key ? 'text-white' : 'text-gray-600'}`} />
                    {service.title}
                  </div>
                  {activeService === key && (
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-current rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Selected Service Details */}
          <div className={`mb-20 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ${services[activeService as keyof typeof services].bgColor}`}>
            <div className="p-8 md:p-12">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${services[activeService as keyof typeof services].color} flex items-center justify-center mr-6`}>
                      {React.createElement(services[activeService as keyof typeof services].icon, { className: "w-8 h-8 text-white" })}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                      {services[activeService as keyof typeof services].title}
                    </h2>
                  </div>

                  <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                    {services[activeService as keyof typeof services].description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {services[activeService as keyof typeof services].stats.map((stat, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <button className="group bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold px-8 py-4 rounded-xl flex items-center hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    <span>Get Started</span>
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services[activeService as keyof typeof services].features.map((feature, idx) => {
                    const FeatureIcon = feature.icon;
                    return (
                      <div
                        key={idx}
                        className={`bg-white/80 backdrop-blur-sm rounded-xl p-5 border border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-lg animate-${services[activeService as keyof typeof services].animation}`}
                        style={{ animationDelay: `${idx * 100}ms` }}
                      >
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-orange-100 to-amber-100 flex items-center justify-center mb-3">
                          <FeatureIcon className="w-6 h-6 text-orange-600" />
                        </div>
                        <h4 className="font-bold text-gray-900 mb-1">{feature.title}</h4>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* All Services Grid */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
              Explore All Services
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredServices.map(([key, service], index) => {
                const Icon = service.icon;
                const isHovered = hoveredCard === index;

                return (
                  <div
                    key={key}
                    className={`relative group cursor-pointer transition-all duration-500 transform ${isHovered ? 'scale-105 z-10' : 'hover:scale-102'}`}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                    onClick={() => setActiveService(key)}
                  >
                    {/* Card */}
                    <div className={`h-full rounded-2xl overflow-hidden border-2 transition-all duration-500 ${activeService === key
                      ? `border-transparent bg-gradient-to-br ${service.color} text-white`
                      : 'border-gray-200 bg-white/80 backdrop-blur-sm hover:border-orange-300'
                      }`}>
                      <div className="p-6">
                        {/* Icon */}
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 ${activeService === key
                          ? 'bg-white/20'
                          : `bg-gradient-to-r ${service.color}`
                          }`}>
                          <Icon className={`w-7 h-7 ${activeService === key ? 'text-white' : 'text-white'}`} />
                        </div>

                        {/* Title */}
                        <h3 className={`text-xl font-bold mb-3 transition-all duration-500 ${activeService === key ? 'text-white' : 'text-gray-900'
                          }`}>
                          {service.title}
                        </h3>

                        {/* Description */}
                        <p className={`text-sm mb-6 transition-all duration-500 ${activeService === key ? 'text-white/90' : 'text-gray-600'
                          }`}>
                          {service.description}
                        </p>

                        {/* Features */}
                        <div className="space-y-2 mb-6">
                          {service.features.slice(0, 3).map((feature, idx) => {
                            const FeatureIcon = feature.icon;
                            return (
                              <div key={idx} className="flex items-center">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center mr-3 transition-all duration-500 ${activeService === key ? 'bg-white/20' : 'bg-orange-100'
                                  }`}>
                                  <FeatureIcon className={`w-3 h-3 ${activeService === key ? 'text-white' : 'text-orange-600'}`} />
                                </div>
                                <span className={`text-xs font-medium transition-all duration-500 ${activeService === key ? 'text-white/90' : 'text-gray-700'
                                  }`}>
                                  {feature.title}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        {/* Button */}
                        <button className={`w-full py-3 rounded-lg font-semibold transition-all duration-500 flex items-center justify-center ${activeService === key
                          ? 'bg-white text-orange-600 hover:bg-white/90'
                          : `bg-gradient-to-r ${service.color} text-white hover:shadow-lg`
                          }`}>
                          Learn More
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </button>
                      </div>
                    </div>

                    {/* Glow effect */}
                    {isHovered && (
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.color} blur-xl opacity-30 -z-10`} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Process Timeline */}
          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
              Our Process
            </h2>

            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 via-amber-500 to-orange-500" />

              {/* Timeline items */}
              {[
                { step: 1, title: 'Discovery', description: 'Understanding your needs and goals', icon: Search },
                { step: 2, title: 'Planning', description: 'Creating detailed strategy and roadmap', icon: FileText },
                { step: 3, title: 'Development', description: 'Building and implementing solutions', icon: Code },
                { step: 4, title: 'Testing', description: 'Quality assurance and optimization', icon: CheckCircle },
                { step: 5, title: 'Launch', description: 'Deployment and go-live', icon: Rocket },
                { step: 6, title: 'Support', description: 'Ongoing maintenance and updates', icon: Users }
              ].map((item, index) => {
                const Icon = item.icon;
                const isEven = index % 2 === 0;

                return (
                  <div key={item.step} className="relative mb-12 md:mb-20">
                    <div className={`flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                      {/* Content */}
                      <div className={`md:w-5/12 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg">
                          <div className="flex items-center mb-4">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center mr-4">
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                          </div>
                          <p className="text-gray-600">{item.description}</p>
                        </div>
                      </div>

                      {/* Circle on timeline */}
                      <div className="absolute left-1/2 transform -translate-x-1/2 md:relative md:left-0 md:transform-none">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center border-4 border-white shadow-xl">
                          <span className="text-white font-bold text-xl">{item.step}</span>
                        </div>
                      </div>

                      {/* Empty space for alignment */}
                      <div className="md:w-5/12" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-3xl p-8 md:p-12 mb-20">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { value: '40+', label: 'Projects Completed', icon: Trophy },
                { value: '98%', label: 'Client Satisfaction', icon: Heart },
                { value: '24/7', label: 'Support Available', icon: Clock },
                { value: '20+', label: 'Team Members', icon: Users }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                    <div className="text-white/90">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Lets discuss how our services can help you achieve your digital goals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                <span>Start Your Project</span>
                <Rocket className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform duration-300" />
              </button>
              <button className="group bg-white border-2 border-orange-500 text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-all duration-300 flex items-center justify-center">
                <span>Book a Consultation</span>
                <Calendar className="w-5 h-5 ml-3 group-hover:scale-110 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) rotate(1deg);
          }
          66% {
            transform: translateY(5px) rotate(-1deg);
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.05;
            transform: scale(1);
          }
          50% {
            opacity: 0.08;
            transform: scale(1.05);
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(249, 115, 22, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(249, 115, 22, 0.6);
          }
        }

        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
        }

        @keyframes slide {
          0% {
            transform: translateX(-10px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }

        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }

        .animate-rotate {
          animation: rotate 20s linear infinite;
        }

        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out infinite;
        }

        .animate-slide {
          animation: slide 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ServicesPage;