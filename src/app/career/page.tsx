"use client"
import React, { useState, useEffect } from 'react';
import { 
  Search,
  MapPin,
  Briefcase,
  Clock,
  DollarSign,
  GraduationCap,
  Users,
  Rocket,
  Heart,
  Target,
  ChevronRight,
  Star,
  Zap,
  Globe,
  Code,
  Palette,
  Smartphone,
  Cloud,
  Shield,
  Award,
  TrendingUp,
  Coffee,
  BookOpen,
  Video,
  Calendar,
  FileText,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
  Mail,
  Phone,
  Home,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

const CareersPage = () => {
  const [animate, setAnimate] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<number | null>(null);
  
  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Job categories
  const categories = [
    { id: 'all', name: 'All Roles', icon: Briefcase, count: 24 },
    { id: 'development', name: 'Development', icon: Code, count: 12 },
    { id: 'design', name: 'Design', icon: Palette, count: 6 },
    { id: 'mobile', name: 'Mobile', icon: Smartphone, count: 4 },
    { id: 'cloud', name: 'Cloud', icon: Cloud, count: 3 },
    { id: 'marketing', name: 'Marketing', icon: TrendingUp, count: 5 },
  ];

  // Job openings data
  const jobOpenings = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      department: 'Development',
      type: 'Full-time',
      location: 'Remote',
      experience: '5+ years',
      salary: '$90,000 - $120,000',
      posted: '2 days ago',
      description: 'We are looking for an experienced Frontend Developer to join our team building cutting-edge web applications.',
      requirements: ['React/Next.js expertise', 'TypeScript proficiency', 'Tailwind CSS', 'REST APIs'],
      benefits: ['Remote work', 'Flexible hours', 'Health insurance', 'Learning budget'],
      urgent: true
    },
    {
      id: 2,
      title: 'UI/UX Designer',
      department: 'Design',
      type: 'Full-time',
      location: 'Karachi, Pakistan',
      experience: '3+ years',
      salary: '$60,000 - $85,000',
      posted: '1 week ago',
      description: 'Join our design team to create beautiful and intuitive user interfaces for digital products.',
      requirements: ['Figma/Adobe XD', 'Design systems', 'User research', 'Prototyping'],
      benefits: ['Creative freedom', 'Latest hardware', 'Design conferences', 'Mentorship'],
      urgent: false
    },
    {
      id: 3,
      title: 'Mobile App Developer',
      department: 'Mobile',
      type: 'Full-time',
      location: 'Hybrid',
      experience: '4+ years',
      salary: '$80,000 - $110,000',
      posted: '3 days ago',
      description: 'Build amazing mobile experiences for iOS and Android platforms.',
      requirements: ['React Native/Flutter', 'Mobile architecture', 'App Store/Play Store', 'Performance optimization'],
      benefits: ['Device allowance', 'App store credits', 'Flexible schedule', 'Gym membership'],
      urgent: true
    },
    {
      id: 4,
      title: 'DevOps Engineer',
      department: 'Cloud',
      type: 'Full-time',
      location: 'Remote',
      experience: '4+ years',
      salary: '$95,000 - $125,000',
      posted: '1 week ago',
      description: 'Manage our cloud infrastructure and implement CI/CD pipelines.',
      requirements: ['AWS/Azure', 'Docker/Kubernetes', 'Terraform', 'Monitoring tools'],
      benefits: ['Certification budget', 'Home office setup', 'Conference tickets', 'Stock options'],
      urgent: false
    },
    {
      id: 5,
      title: 'Digital Marketing Specialist',
      department: 'Marketing',
      type: 'Full-time',
      location: 'Lahore, Pakistan',
      experience: '3+ years',
      salary: '$50,000 - $70,000',
      posted: '2 weeks ago',
      description: 'Drive growth through digital marketing campaigns and strategies.',
      requirements: ['SEO/SEM', 'Social media marketing', 'Analytics tools', 'Content creation'],
      benefits: ['Performance bonuses', 'Marketing budget', 'Remote days', 'Team events'],
      urgent: false
    },
    {
      id: 6,
      title: 'Backend Developer (Node.js)',
      department: 'Development',
      type: 'Full-time',
      location: 'Islamabad, Pakistan',
      experience: '4+ years',
      salary: '$85,000 - $115,000',
      posted: '5 days ago',
      description: 'Build scalable backend services and APIs for our products.',
      requirements: ['Node.js/Express', 'PostgreSQL/MongoDB', 'Microservices', 'Redis'],
      benefits: ['Learning stipend', 'Health insurance', 'Paid time off', 'Team retreats'],
      urgent: true
    },
  ];

  // Company values
  const companyValues = [
    {
      icon: Heart,
      title: 'People First',
      description: 'We believe our team is our greatest asset and invest in their growth and wellbeing.'
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for excellence in everything we do, delivering quality that exceeds expectations.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work together across teams to achieve common goals and share knowledge freely.'
    },
    {
      icon: Rocket,
      title: 'Innovation',
      description: 'We embrace change and continuously seek better ways to solve problems.'
    }
  ];

  // Employee benefits
  const benefits = [
    { icon: DollarSign, title: 'Competitive Salary', description: 'Market-leading compensation packages' },
    { icon: Home, title: 'Remote Work', description: 'Work from anywhere in the world' },
    { icon: Calendar, title: 'Flexible Hours', description: 'Choose your own working hours' },
    { icon: BookOpen, title: 'Learning Budget', description: '$2,000 annual learning budget' },
    { icon: Shield, title: 'Health Insurance', description: 'Comprehensive health coverage' },
    { icon: Coffee, title: 'Wellness Program', description: 'Mental and physical wellness support' },
    { icon: Globe, title: 'Team Retreats', description: 'Annual international team meetups' },
    { icon: Award, title: 'Stock Options', description: 'Own a piece of the company' },
  ];

  // Filtered jobs based on category and search
  const filteredJobs = jobOpenings.filter(job => {
    const matchesCategory = activeCategory === 'all' || job.department.toLowerCase() === activeCategory;
    const matchesSearch = searchQuery === '' || 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-orange-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center">
            <h1 className={`text-4xl md:text-6xl font-bold text-white mb-6 transition-all duration-700 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              Join Our Growing Team
            </h1>
            <p className={`text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto transition-all duration-700 delay-300 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              Build the future with us. Were looking for talented people who are passionate about creating amazing digital experiences.
            </p>
            <div className={`flex flex-wrap justify-center gap-4 transition-all duration-700 delay-500 ${animate ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 text-white flex items-center">
                <Users className="w-5 h-5 mr-2" />
                <span className="font-semibold">50+ Team Members</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 text-white flex items-center">
                <Globe className="w-5 h-5 mr-2" />
                <span className="font-semibold">Remote First</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 text-white flex items-center">
                <Star className="w-5 h-5 mr-2" />
                <span className="font-semibold">5.0 Rating</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
      </section>

      {/* Why Join Us Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Join Blue Fountain Media?
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Were not just building products; were building careers and creating opportunities for growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {companyValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className={`bg-gradient-to-br from-orange-50 to-white border border-orange-100 rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center mb-6">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>

          {/* Benefits Grid */}
          <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
              Employee Benefits & Perks
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={index}
                    className={`bg-white rounded-xl p-6 border border-orange-100 transition-all duration-300 hover:shadow-lg ${animate ? 'opacity-100' : 'opacity-0'}`}
                    style={{ transitionDelay: `${index * 50 + 400}ms` }}
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">{benefit.title}</h4>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Current Open Positions
            </h2>
            <p className="text-gray-600 text-lg">
              {filteredJobs.length} open positions across {categories.length - 1} departments
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`flex items-center whitespace-nowrap px-4 py-3 rounded-xl transition-all duration-300 ${activeCategory === category.id 
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg' 
                        : 'bg-white text-gray-700 border border-gray-200 hover:border-orange-300'
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {category.name}
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${activeCategory === category.id 
                        ? 'bg-white/20' 
                        : 'bg-orange-100 text-orange-700'
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Job Listings */}
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredJobs.map((job, index) => (
              <div
                key={job.id}
                className={`bg-white rounded-2xl border-2 transition-all duration-300 cursor-pointer ${selectedJob === job.id 
                  ? 'border-orange-500 shadow-2xl scale-[1.02]' 
                  : 'border-gray-200 hover:border-orange-300 hover:shadow-xl'
                } ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                        {job.urgent && (
                          <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
                            URGENT
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm">
                          <Briefcase className="w-3 h-3 mr-1" />
                          {job.department}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                          <Clock className="w-3 h-3 mr-1" />
                          {job.type}
                        </span>
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
                          <MapPin className="w-3 h-3 mr-1" />
                          {job.location}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${selectedJob === job.id ? 'rotate-90' : ''}`} />
                  </div>

                  <p className="text-gray-600 mb-4">{job.description}</p>

                  <div className="flex flex-wrap items-center justify-between">
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center text-gray-600">
                        <GraduationCap className="w-4 h-4 mr-1" />
                        <span className="text-sm">{job.experience}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <DollarSign className="w-4 h-4 mr-1" />
                        <span className="text-sm">{job.salary}</span>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">{job.posted}</span>
                  </div>

                  {/* Expanded Job Details */}
                  {selectedJob === job.id && (
                    <div className="mt-6 pt-6 border-t border-gray-200 animate-slideDown">
                      <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <h4 className="font-bold text-gray-900 mb-3">Requirements</h4>
                          <ul className="space-y-2">
                            {job.requirements.map((req, idx) => (
                              <li key={idx} className="flex items-center text-gray-600">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 mb-3">Benefits</h4>
                          <ul className="space-y-2">
                            {job.benefits.map((benefit, idx) => (
                              <li key={idx} className="flex items-center text-gray-600">
                                <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                          Apply Now
                        </button>
                        <button className="flex-1 bg-white border border-orange-500 text-orange-600 font-semibold py-3 px-6 rounded-xl hover:bg-orange-50 transition-all duration-300">
                          Save for Later
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* No Jobs Found */}
          {filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto bg-gradient-to-r from-orange-100 to-amber-100 rounded-full flex items-center justify-center mb-6">
                <Search className="w-12 h-12 text-orange-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">No Jobs Found</h3>
              <p className="text-gray-600 mb-8">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                View All Positions
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Application Process */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Hiring Process
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Simple, transparent, and designed to help you shine
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500"></div>

            {[
              { step: 1, icon: FileText, title: 'Application', description: 'Submit your application and resume' },
              { step: 2, icon: Video, title: 'Screening', description: 'Initial video call with HR' },
              { step: 3, icon: Code, title: 'Technical', description: 'Skills assessment and technical interview' },
              { step: 4, icon: Users, title: 'Final', description: 'Meet the team and final decision' },
            ].map((process, index) => {
              const Icon = process.icon;
              return (
                <div key={process.step} className="relative text-center">
                  <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center mb-6 relative z-10 transition-all duration-300 hover:scale-110 ${animate ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
                    style={{ transitionDelay: `${index * 200}ms` }}>
                    <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                      <Icon className="w-10 h-10 text-orange-600" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-white border-4 border-orange-500 flex items-center justify-center">
                      <span className="font-bold text-orange-600">{process.step}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{process.title}</h3>
                  <p className="text-gray-600">{process.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Culture & Team Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Life at Blue Fountain Media
              </h2>
              <p className="text-gray-700 text-lg mb-8">
                We believe work should be meaningful, challenging, and fun. Our culture is built on trust, autonomy, and continuous learning.
              </p>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center mr-4">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">Fast-Paced Innovation</h3>
                    <p className="text-gray-600">Work on cutting-edge projects with the latest technologies.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center mr-4">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">Global Team</h3>
                    <p className="text-gray-600">Collaborate with talented people from around the world.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center mr-4">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">Continuous Learning</h3>
                    <p className="text-gray-600">Regular workshops, conferences, and learning opportunities.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                'Team Building Events',
                'Hackathons',
                'Tech Talks',
                'Wellness Programs',
                'Remote Work Setup',
                'Career Growth'
              ].map((item, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-xl p-6 border border-orange-100 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-2 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center mx-auto mb-4">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-gray-900">{item}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Build the Future With Us?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Dont see the perfect role? Were always looking for talented people. Send us your resume and well keep you in mind for future opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 font-bold px-8 py-4 rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              Submit General Application
            </button>
            <button className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white/10 transition-all duration-300">
              Contact Our HR Team
            </button>
          </div>
          <div className="mt-12 flex justify-center space-x-6">
            <a href="#" className="text-white/80 hover:text-white transition-colors duration-300">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors duration-300">
              <Twitter className="w-6 h-6" />
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors duration-300">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="text-white/80 hover:text-white transition-colors duration-300">
              <Instagram className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-20px) translateX(10px);
          }
          66% {
            transform: translateY(10px) translateX(-10px);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-float {
          animation: float 8s ease-in-out infinite;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default CareersPage;