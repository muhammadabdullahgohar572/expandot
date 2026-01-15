"use client"
import React, { useEffect, useRef } from 'react';

// We'll use inline SVG icons to avoid external dependencies
const Icons = {
  Calendar: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  User: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  TrendingUp: () => (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  Zap: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  BookOpen: () => (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  Users: () => (
    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-7.5a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
    </svg>
  ),
};

interface BlogPost {
  id: number;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  excerpt: string;
  tag: string;
  accentColor: string;
}

const BlogSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "Utilizing mobile technology in the field",
      category: "TECHNOLOGY",
      author: "Moderna Agency",
      date: "2 years ago",
      readTime: "5 min read",
      imageUrl: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      excerpt: "Exploring how mobile technology is revolutionizing field operations and increasing productivity across various industries.",
      tag: "BLOG SINGLE",
      accentColor: "from-orange-500 to-amber-500"
    },
    {
      id: 2,
      title: "Success Story: Businessman in Harlem",
      category: "BUSINESS",
      author: "Moderna Agency",
      date: "2 years ago",
      readTime: "4 min read",
      imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      excerpt: "Discover how one entrepreneur transformed his Harlem-based business using innovative strategies and community engagement.",
      tag: "CASE STUDY",
      accentColor: "from-amber-600 to-orange-600"
    },
    {
      id: 3,
      title: "The Future of Digital Marketing",
      category: "MARKETING",
      author: "Moderna Agency",
      date: "1 year ago",
      readTime: "6 min read",
      imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      excerpt: "An in-depth look at emerging trends and technologies shaping the future of digital marketing strategies.",
      tag: "FEATURED",
      accentColor: "from-orange-400 to-yellow-500"
    },
    {
      id: 4,
      title: "Sustainable Business Practices in 2024",
      category: "SUSTAINABILITY",
      author: "Moderna Agency",
      date: "6 months ago",
      readTime: "7 min read",
      imageUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      excerpt: "How companies are implementing sustainable practices to drive growth while reducing environmental impact.",
      tag: "TRENDING",
      accentColor: "from-yellow-500 to-orange-500"
    },
    {
      id: 4,
      title: "Sustainable Business Practices in 2024",
      category: "SUSTAINABILITY",
      author: "Moderna Agency",
      date: "6 months ago",
      readTime: "7 min read",
      imageUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      excerpt: "How companies are implementing sustainable practices to drive growth while reducing environmental impact.",
      tag: "TRENDING",
      accentColor: "from-yellow-500 to-orange-500"
    },
    {
      id: 4,
      title: "Sustainable Business Practices in 2024",
      category: "SUSTAINABILITY",
      author: "Moderna Agency",
      date: "6 months ago",
      readTime: "7 min read",
      imageUrl: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      excerpt: "How companies are implementing sustainable practices to drive growth while reducing environmental impact.",
      tag: "TRENDING",
      accentColor: "from-yellow-500 to-orange-500"
    }
  ];

  useEffect(() => {
    // Add animation classes to elements when they come into view
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // Create floating animation effect
  useEffect(() => {
    const createFloatingElements = () => {
      const container = document.querySelector('.floating-container');
      if (!container) return;

      // Create floating elements
      for (let i = 0; i < 15; i++) {
        const element = document.createElement('div');
        element.className = 'absolute rounded-full bg-gradient-to-r from-orange-200/20 to-amber-200/10';
        element.style.width = `${Math.random() * 60 + 20}px`;
        element.style.height = element.style.width;
        element.style.left = `${Math.random() * 100}%`;
        element.style.top = `${Math.random() * 100}%`;

        // Add animation
        element.style.animation = `float ${15 + Math.random() * 10}s ease-in-out infinite`;
        element.style.animationDelay = `${Math.random() * 5}s`;

        container.appendChild(element);
      }
    };

    createFloatingElements();
  }, []);

  // Add CSS animations to head
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0) translateX(0); }
        50% { transform: translateY(-20px) translateX(10px); }
      }
      
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      
      @keyframes scaleIn {
        from {
          opacity: 0;
          transform: scale(0.9);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
      
      @keyframes slideInRight {
        from {
          opacity: 0;
          transform: translateX(30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      
      @keyframes pulseGlow {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.7; }
      }
      
      @keyframes shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      
      @keyframes spinSlow {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      
      .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
      }
      
      .delay-100 { animation-delay: 0.1s; }
      .delay-200 { animation-delay: 0.2s; }
      .delay-300 { animation-delay: 0.3s; }
      .delay-400 { animation-delay: 0.4s; }
      
      .hover-lift:hover {
        transform: translateY(-8px);
        box-shadow: 0 20px 40px rgba(249, 115, 22, 0.15);
      }
      
      .hover-scale:hover {
        transform: scale(1.05);
      }
      
      .hover-glow:hover {
        box-shadow: 0 0 30px rgba(251, 191, 36, 0.4);
      }
      
      .transition-all {
        transition: all 0.3s ease-in-out;
      }
      
      .line-clamp-2 {
        overflow: hidden;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-20 bg-gradient-to-br from-white via-orange-50/30 to-white overflow-hidden"
    >
      {/* Animated Background */}
      <div className="floating-container absolute inset-0 overflow-hidden pointer-events-none"></div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-orange-100 to-amber-100 rounded-full shadow-lg animate-on-scroll"
            style={{ animation: 'fadeInUp 0.8s ease-out' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full blur-md opacity-75 animate-pulse"></div>
              <div className="relative w-4 h-4 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
            </div>
            <span className="text-sm font-bold text-gray-800 tracking-wider uppercase">
              # Articles daily updated
            </span>
            <Icons.Zap />
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-on-scroll"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.1s both' }}>
            Latest <span className="bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text text-transparent">Insights</span> & Stories
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto animate-on-scroll"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.2s both' }}>
            Explore our collection of articles, case studies, and success stories from industry experts
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="group relative bg-white rounded-3xl shadow-xl transition-all duration-500 overflow-hidden hover-lift animate-on-scroll"
              style={{ animation: `scaleIn 0.6s ease-out ${index * 0.1}s both` }}
            >
              {/* Gradient Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 rounded-3xl p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-white rounded-2xl h-full"></div>
              </div>

              <div className="relative bg-white rounded-2xl overflow-hidden h-full">
                {/* Image Container */}
                <div className="relative overflow-hidden h-64">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Tag Badge */}
                  <div className="absolute top-4 left-4 z-20"
                    style={{ animation: `slideInRight 0.5s ease-out ${0.3 + index * 0.1}s both` }}>
                    <span className="px-4 py-2 bg-white/95 backdrop-blur-sm text-gray-900 text-sm font-bold rounded-full shadow-lg">
                      {post.tag}
                    </span>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className={`px-4 py-2 bg-gradient-to-r ${post.accentColor} text-white text-xs font-bold rounded-full shadow-lg`}>
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta Information */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-gradient-to-r from-orange-100 to-amber-100 rounded-lg">
                        <Icons.User />
                      </div>
                      <span className="text-sm font-medium text-gray-700">{post.author}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Icons.Calendar />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Icons.Clock />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>

                  {/* Title & Excerpt */}
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-6 line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Read More Button */}
                  <div className="relative overflow-hidden rounded-xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-50 to-amber-50 group-hover:from-orange-100 group-hover:to-amber-100 transition-all duration-300"></div>
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    <button className="relative flex items-center gap-3 w-full justify-center py-3">
                      <span className="font-bold text-transparent bg-gradient-to-r from-orange-600 to-amber-500 bg-clip-text">
                        Read Full Article
                      </span>
                      <div className="animate-pulse">
                        <Icons.ArrowRight />
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 pt-12 border-t border-orange-200/50">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { icon: Icons.BookOpen, value: "500+", label: "Articles Published", color: "from-orange-500 to-amber-500" },
              { icon: Icons.Users, value: "50K+", label: "Monthly Readers", color: "from-amber-500 to-orange-500" },
              { icon: Icons.TrendingUp, value: "100+", label: "Expert Contributors", color: "from-orange-400 to-yellow-500" },
              { icon: Icons.Zap, value: "Daily", label: "Content Updates", color: "from-yellow-500 to-orange-500" }
            ].map((stat, index) => (
              <div
                key={index}
                className="relative group animate-on-scroll"
                style={{ animation: `fadeInUp 0.6s ease-out ${0.2 + index * 0.1}s both` }}
              >
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg transition-all duration-300 border border-orange-100 hover-scale hover-glow">
                  <div className={`p-3 bg-gradient-to-r ${stat.color} rounded-xl w-14 h-14 flex items-center justify-center mb-4`}>
                    <stat.icon />
                  </div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
                {/* Animated background effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 -z-10"></div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <button className="relative inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white font-bold rounded-2xl transition-all duration-300 overflow-hidden group hover-scale animate-on-scroll"
            style={{ animation: 'fadeInUp 0.8s ease-out 0.6s both' }}>
            {/* Animated shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

            <span className="text-lg">View All Articles</span>
            <div className="w-6 h-6 animate-spin-slow">
              <Icons.ArrowRight />
            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-white/30 rounded-full"
                  style={{
                    animation: `float ${1.5 + Math.random()}s ease-in-out infinite ${i * 0.2}s`,
                    left: `${Math.random() * 100}%`,
                    top: '100%',
                  }}
                />
              ))}
            </div>
          </button>

          <p className="mt-6 text-gray-600 animate-on-scroll"
            style={{ animation: 'pulseGlow 2s ease-in-out infinite' }}>
            New content added every day
          </p>
        </div>
      </div>

      {/* Add spin animation style */}
      <style>{`
        .animate-spin-slow {
          animation: spinSlow 3s linear infinite;
        }
        
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default BlogSection;