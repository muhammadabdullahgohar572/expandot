"use client"
import React, { useState, useEffect } from 'react';
import { 
  Search,
  Filter,
  Calendar,
  User,
  Clock,
  Eye,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  TrendingUp,
  ChevronRight,
  ArrowRight,
  Tag,
  Folder,
  TrendingUp as TrendingIcon,
  Zap,
  Star,
  BookOpen,
  PenTool,
  Code,
  Palette,
  Smartphone,
  Brain,
  Shield,
  Target,
  Globe,
  Rocket,
  Users,
  Award,
  Coffee,
  ExternalLink,
  X,
  Menu,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Send,
  ThumbsUp,
  ThumbsDown,
  CheckCircle,
  Hash,
  MoreHorizontal,
  ChevronLeft,
  ChevronDown,
  Plus,
  Minus,
  Book,
  FileText,
  Image as ImageIcon,
  Video as VideoIcon,
  Music,
  Download,
  Upload,
  Link,
  Copy,
  Scissors,
  Edit
} from 'lucide-react';

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredPost, setHoveredPost] = useState<number | null>(null);
  const [selectedPost, setSelectedPost] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isReadingMode, setIsReadingMode] = useState(false);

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

  // Blog categories
  const categories = [
    { id: 'all', name: 'All Posts', icon: BookOpen, count: 48 },
    { id: 'tech', name: 'Technology', icon: Code, count: 15 },
    { id: 'design', name: 'Design', icon: Palette, count: 10 },
    { id: 'marketing', name: 'Marketing', icon: TrendingUp, count: 8 },
    { id: 'ai', name: 'AI & ML', icon: Brain, count: 7 },
    { id: 'mobile', name: 'Mobile', icon: Smartphone, count: 5 },
    { id: 'security', name: 'Security', icon: Shield, count: 3 },
  ];

  // Blog posts data
  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Web Development in 2024',
      excerpt: 'Explore the latest trends and technologies shaping the future of web development.',
      author: 'Sarah Johnson',
      authorRole: 'Lead Developer',
      date: 'Mar 15, 2024',
      readTime: '8 min read',
      views: '2.4k',
      likes: 124,
      comments: 42,
      category: 'tech',
      tags: ['Web Dev', 'Trends', 'JavaScript'],
      featured: true,
      imageColor: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      title: 'UI/UX Design Principles for Better Conversion',
      excerpt: 'Learn how thoughtful design can significantly improve your conversion rates.',
      author: 'Michael Chen',
      authorRole: 'Design Director',
      date: 'Mar 12, 2024',
      readTime: '6 min read',
      views: '1.8k',
      likes: 98,
      comments: 28,
      category: 'design',
      tags: ['UI/UX', 'Design', 'Conversion'],
      featured: true,
      imageColor: 'from-purple-500 to-pink-500'
    },
    {
      id: 3,
      title: 'AI Revolution: How Machine Learning is Changing Business',
      excerpt: 'Discover practical applications of AI in modern business operations.',
      author: 'Dr. Alex Rivera',
      authorRole: 'AI Researcher',
      date: 'Mar 10, 2024',
      readTime: '10 min read',
      views: '3.2k',
      likes: 156,
      comments: 51,
      category: 'ai',
      tags: ['AI', 'Machine Learning', 'Business'],
      featured: true,
      imageColor: 'from-orange-500 to-red-500'
    },
    {
      id: 4,
      title: 'Mobile App Security Best Practices',
      excerpt: 'Essential security measures every mobile developer should implement.',
      author: 'James Wilson',
      authorRole: 'Security Expert',
      date: 'Mar 8, 2024',
      readTime: '7 min read',
      views: '1.5k',
      likes: 76,
      comments: 19,
      category: 'security',
      tags: ['Security', 'Mobile', 'Development'],
      featured: false,
      imageColor: 'from-green-500 to-emerald-500'
    },
    {
      id: 5,
      title: 'Digital Marketing Strategies for 2024',
      excerpt: 'Updated marketing strategies to stay ahead in the digital landscape.',
      author: 'Emma Davis',
      authorRole: 'Marketing Head',
      date: 'Mar 5, 2024',
      readTime: '5 min read',
      views: '2.1k',
      likes: 112,
      comments: 35,
      category: 'marketing',
      tags: ['Marketing', 'Digital', 'Strategy'],
      featured: false,
      imageColor: 'from-yellow-500 to-amber-500'
    },
    {
      id: 6,
      title: 'Building Scalable Cloud Architecture',
      excerpt: 'Architectural patterns for building scalable and reliable cloud systems.',
      author: 'Robert Kim',
      authorRole: 'Cloud Architect',
      date: 'Mar 3, 2024',
      readTime: '9 min read',
      views: '1.9k',
      likes: 89,
      comments: 22,
      category: 'tech',
      tags: ['Cloud', 'Architecture', 'Scalability'],
      featured: false,
      imageColor: 'from-indigo-500 to-violet-500'
    },
    {
      id: 7,
      title: 'The Psychology of Color in Design',
      excerpt: 'How color choices impact user behavior and brand perception.',
      author: 'Lisa Wang',
      authorRole: 'UX Psychologist',
      date: 'Feb 28, 2024',
      readTime: '6 min read',
      views: '1.7k',
      likes: 94,
      comments: 31,
      category: 'design',
      tags: ['Design', 'Psychology', 'Color'],
      featured: false,
      imageColor: 'from-pink-500 to-rose-500'
    },
    {
      id: 8,
      title: 'SEO Trends You Cannot Ignore in 2024',
      excerpt: 'Latest SEO strategies to improve your website ranking.',
      author: 'David Park',
      authorRole: 'SEO Specialist',
      date: 'Feb 25, 2024',
      readTime: '5 min read',
      views: '2.3k',
      likes: 132,
      comments: 44,
      category: 'marketing',
      tags: ['SEO', 'Marketing', 'Trends'],
      featured: false,
      imageColor: 'from-teal-500 to-cyan-500'
    }
  ];

  // Popular tags
  const popularTags = [
    { name: 'Web Development', count: 42 },
    { name: 'AI & ML', count: 38 },
    { name: 'UI/UX Design', count: 35 },
    { name: 'Digital Marketing', count: 29 },
    { name: 'Mobile Apps', count: 26 },
    { name: 'Cloud Computing', count: 24 },
    { name: 'Cybersecurity', count: 18 },
    { name: 'Startup Tips', count: 15 }
  ];

  // Recent comments
  const recentComments = [
    { user: 'Alex Turner', comment: 'Great insights on AI applications!', post: 'AI Revolution', time: '2 hours ago' },
    { user: 'Maria Garcia', comment: 'Very helpful design principles.', post: 'UI/UX Design', time: '5 hours ago' },
    { user: 'John Smith', comment: 'Looking forward to more security content.', post: 'Mobile Security', time: '1 day ago' },
    { user: 'Sarah Lee', comment: 'These marketing strategies work!', post: 'Digital Marketing', time: '2 days ago' }
  ];

  // Filter posts
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);
  const selectedPostData = blogPosts.find(post => post.id === selectedPost);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-orange-50/20 to-white">
      {/* Reading Mode Overlay */}
      {isReadingMode && selectedPostData && (
        <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="flex justify-between items-center mb-8">
              <button
                onClick={() => setIsReadingMode(false)}
                className="flex items-center text-orange-600 hover:text-orange-700"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Back to Blog
              </button>
              <div className="flex items-center space-x-4">
                <button className="p-2 rounded-lg bg-orange-100 text-orange-600">
                  <Bookmark className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-lg bg-orange-100 text-orange-600">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <article className="prose prose-lg max-w-none">
              <div className={`h-64 rounded-2xl bg-gradient-to-r ${selectedPostData.imageColor} mb-8`} />
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-gray-600">
                    <User className="w-4 h-4 mr-2" />
                    {selectedPostData.author}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    {selectedPostData.date}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-4 h-4 mr-2" />
                    {selectedPostData.readTime}
                  </div>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                {selectedPostData.title}
              </h1>

              <div className="mb-8">
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedPostData.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between py-6 border-y border-gray-200">
                  <div className="flex items-center space-x-6">
                    <button className="flex items-center text-gray-700 hover:text-orange-600">
                      <Heart className="w-5 h-5 mr-2" />
                      {selectedPostData.likes}
                    </button>
                    <button className="flex items-center text-gray-700 hover:text-orange-600">
                      <MessageCircle className="w-5 h-5 mr-2" />
                      {selectedPostData.comments}
                    </button>
                    <button className="flex items-center text-gray-700 hover:text-orange-600">
                      <Eye className="w-5 h-5 mr-2" />
                      {selectedPostData.views}
                    </button>
                  </div>
                  <div className="flex items-center space-x-4">
                    <button className="text-gray-500 hover:text-orange-600">
                      <Facebook className="w-5 h-5" />
                    </button>
                    <button className="text-gray-500 hover:text-orange-600">
                      <Twitter className="w-5 h-5" />
                    </button>
                    <button className="text-gray-500 hover:text-orange-600">
                      <Linkedin className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Article Content */}
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <p>
                  This is where the full article content would appear. In a real implementation,
                  this would contain the complete blog post with headings, paragraphs, images,
                  and other rich content elements.
                </p>
                
                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Introduction</h2>
                <p>
                  Welcome to our comprehensive guide on the topic. In this article, well explore
                  various aspects and provide practical insights that you can apply immediately.
                </p>

                <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-8 my-8 border border-orange-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Zap className="w-5 h-5 text-orange-500 mr-3" />
                    Key Takeaways
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      Important point number one that readers should remember
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      Crucial insight number two with practical applications
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      Essential strategy number three for implementation
                    </li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Deep Dive</h2>
                <p>
                  Lets dive deeper into the subject matter. Here we explore the technical details,
                  share case studies, and provide actionable advice based on real-world experience.
                </p>

                <blockquote className="border-l-4 border-orange-500 pl-6 py-3 my-8 italic text-gray-600">
                  The most innovative solutions often come from understanding the fundamentals
                  and building upon them with creativity and precision.
                </blockquote>

                <p>
                  Continue reading for more insights, practical examples, and step-by-step guides
                  that will help you master this topic and apply it to your work.
                </p>
              </div>

              {/* Comments Section */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Comments ({selectedPostData.comments})
                </h3>
                <div className="space-y-6">
                  {[1, 2, 3].map((comment) => (
                    <div key={comment} className="bg-gray-50 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center text-white font-bold mr-4">
                            U{comment}
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900">User {comment}</h4>
                            <p className="text-sm text-gray-500">2 days ago</p>
                          </div>
                        </div>
                        <button className="text-gray-500 hover:text-orange-600">
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-gray-700 mb-4">
                        Great article! Very insightful and well-written. Looking forward to more content like this.
                      </p>
                      <div className="flex items-center space-x-4">
                        <button className="flex items-center text-gray-600 hover:text-orange-600">
                          <ThumbsUp className="w-4 h-4 mr-1" />
                          12
                        </button>
                        <button className="flex items-center text-gray-600 hover:text-orange-600">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          Reply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Comment */}
                <div className="mt-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">Add a Comment</h4>
                  <div className="space-y-4">
                    <textarea
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      rows={4}
                      placeholder="Share your thoughts..."
                    />
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-4">
                        <button className="p-2 rounded-lg bg-gray-100 text-gray-700">
                          <ImageIcon className="w-5 h-5" />
                        </button>
                        <button className="p-2 rounded-lg bg-gray-100 text-gray-700">
                          <Link className="w-5 h-5" />
                        </button>
                        <button className="p-2 rounded-lg bg-gray-100 text-gray-700">
                          <Code className="w-5 h-5" />
                        </button>
                      </div>
                      <button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300">
                        Post Comment
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      )}

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 z-40 transition-all duration-300"
           style={{ width: `${scrollProgress}%` }} />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-500/5 via-amber-500/5 to-orange-500/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 font-semibold text-sm uppercase tracking-wider mb-6">
              <BookOpen className="w-4 h-4 mr-2" />
              Insights & Tutorials
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600">
                Blue Fountain
              </span>
              <br />
              <span className="relative">
                Blog & Resources
                <div className="absolute -bottom-2 left-0 w-full h-3 bg-gradient-to-r from-orange-200 to-amber-200 opacity-50 rounded-full" />
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto mb-10">
              Expert insights, tutorials, and industry news from our team of digital specialists
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative mb-12">
              <div className="relative">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search articles, tutorials, and resources..."
                  className="w-full pl-14 pr-6 py-4 bg-white border border-gray-200 rounded-2xl focus:ring-3 focus:ring-orange-500/30 focus:border-orange-500 shadow-lg transition-all duration-300"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                  <Filter className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              {/* Featured Posts */}
              {featuredPosts.length > 0 && (
                <div className="mb-12">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                      <span className="flex items-center">
                        <Star className="w-6 h-6 text-orange-500 mr-3" />
                        Featured Articles
                      </span>
                    </h2>
                    <button className="text-orange-600 hover:text-orange-700 font-semibold flex items-center">
                      View All
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {featuredPosts.map((post) => (
                      <article
                        key={post.id}
                        className={`group bg-white rounded-2xl overflow-hidden border-2 border-transparent hover:border-orange-300 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer ${
                          hoveredPost === post.id ? 'scale-102' : ''
                        }`}
                        onMouseEnter={() => setHoveredPost(post.id)}
                        onMouseLeave={() => setHoveredPost(null)}
                        onClick={() => {
                          setSelectedPost(post.id);
                          setIsReadingMode(true);
                        }}
                      >
                        <div className={`h-48 bg-gradient-to-r ${post.imageColor} relative overflow-hidden`}>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-semibold rounded-full">
                              Featured
                            </span>
                          </div>
                          <div className="absolute bottom-4 right-4">
                            <span className="px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-sm rounded-full">
                              {post.category.toUpperCase()}
                            </span>
                          </div>
                        </div>
                        
                        <div className="p-6">
                          <div className="flex items-center text-sm text-gray-500 mb-3">
                            <User className="w-4 h-4 mr-2" />
                            <span className="mr-4">{post.author}</span>
                            <Calendar className="w-4 h-4 mr-2" />
                            <span>{post.date}</span>
                          </div>
                          
                          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors duration-300">
                            {post.title}
                          </h3>
                          
                          <p className="text-gray-600 mb-4">
                            {post.excerpt}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <span className="flex items-center text-gray-500">
                                <Clock className="w-4 h-4 mr-1" />
                                {post.readTime}
                              </span>
                              <span className="flex items-center text-gray-500">
                                <Eye className="w-4 h-4 mr-1" />
                                {post.views}
                              </span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <button className="text-gray-400 hover:text-red-500 transition-colors duration-300">
                                <Heart className="w-5 h-5" />
                              </button>
                              <button className="text-gray-400 hover:text-blue-500 transition-colors duration-300">
                                <Share2 className="w-5 h-5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id)}
                      className={`flex items-center px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                        activeCategory === category.id
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="w-4 h-4 mr-2" />
                      {category.name}
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                        activeCategory === category.id
                          ? 'bg-white/20'
                          : 'bg-white'
                      }`}>
                        {category.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Blog Posts Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className={`group bg-white rounded-2xl border border-gray-200 hover:border-orange-300 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer ${
                      hoveredPost === post.id ? 'scale-102' : ''
                    }`}
                    onMouseEnter={() => setHoveredPost(post.id)}
                    onMouseLeave={() => setHoveredPost(null)}
                    onClick={() => {
                      setSelectedPost(post.id);
                      setIsReadingMode(true);
                    }}
                  >
                    <div className={`h-40 bg-gradient-to-r ${post.imageColor} relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300" />
                      <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-900 text-sm font-semibold rounded-full">
                          {post.category.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-5">
                      <div className="flex items-center text-xs text-gray-500 mb-2">
                        <Calendar className="w-3 h-3 mr-1" />
                        {post.date}
                        <span className="mx-2">•</span>
                        <Clock className="w-3 h-3 mr-1" />
                        {post.readTime}
                      </div>
                      
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-300 line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center text-white text-xs font-bold mr-3">
                            {post.author.charAt(0)}
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{post.author}</div>
                            <div className="text-xs text-gray-500">{post.authorRole}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-3">
                          <span className="flex items-center text-xs text-gray-500">
                            <Eye className="w-3 h-3 mr-1" />
                            {post.views}
                          </span>
                          <button className="text-gray-400 hover:text-orange-600">
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* No Results */}
              {filteredPosts.length === 0 && (
                <div className="text-center py-16">
                  <div className="w-24 h-24 mx-auto bg-gradient-to-r from-orange-100 to-amber-100 rounded-full flex items-center justify-center mb-6">
                    <Search className="w-12 h-12 text-orange-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">No Articles Found</h3>
                  <p className="text-gray-600 mb-8">Try adjusting your search or filter criteria</p>
                  <button
                    onClick={() => {
                      setActiveCategory('all');
                      setSearchQuery('');
                    }}
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
                  >
                    View All Articles
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </div>
              )}

              {/* Pagination */}
              <div className="mt-12 flex justify-center">
                <nav className="flex items-center space-x-2">
                  <button className="w-10 h-10 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center hover:bg-gray-200 transition-colors duration-300">
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white flex items-center justify-center">
                    1
                  </button>
                  <button className="w-10 h-10 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center hover:bg-gray-200 transition-colors duration-300">
                    2
                  </button>
                  <button className="w-10 h-10 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center hover:bg-gray-200 transition-colors duration-300">
                    3
                  </button>
                  <span className="text-gray-500">...</span>
                  <button className="w-10 h-10 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center hover:bg-gray-200 transition-colors duration-300">
                    8
                  </button>
                  <button className="w-10 h-10 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center hover:bg-gray-200 transition-colors duration-300">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </nav>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-8">
              {/* Newsletter Subscription */}
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-6 text-white">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                  <Send className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Stay Updated</h3>
                <p className="text-white/90 mb-6">
                  Get the latest articles and resources delivered to your inbox
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full px-4 py-3 rounded-xl text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white/50 focus:outline-none"
                  />
                  <button className="w-full bg-white text-orange-600 font-semibold py-3 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                    Subscribe
                  </button>
                </div>
                <p className="text-white/70 text-xs mt-4">
                  No spam. Unsubscribe anytime.
                </p>
              </div>

              {/* Popular Tags */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <Hash className="w-5 h-5 text-orange-500 mr-3" />
                  Popular Topics
                </h3>
                <div className="flex flex-wrap gap-2">
                  {popularTags.map((tag) => (
                    <button
                      key={tag.name}
                      className="px-3 py-2 bg-gray-100 hover:bg-orange-100 text-gray-700 hover:text-orange-700 rounded-lg text-sm font-medium transition-colors duration-300"
                    >
                      {tag.name}
                      <span className="ml-2 text-gray-500 text-xs">({tag.count})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Recent Comments */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                  <MessageCircle className="w-5 h-5 text-orange-500 mr-3" />
                  Recent Comments
                </h3>
                <div className="space-y-4">
                  {recentComments.map((comment, idx) => (
                    <div key={idx} className="pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                      <div className="flex items-start mb-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 flex items-center justify-center text-white text-xs font-bold mr-3 flex-shrink-0">
                          {comment.user.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{comment.user}</h4>
                          <p className="text-sm text-gray-600 mt-1">{comment.comment}</p>
                          <div className="flex items-center text-xs text-gray-500 mt-2">
                            <span>on {comment.post}</span>
                            <span className="mx-2">•</span>
                            <span>{comment.time}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Media */}
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white">
                <h3 className="text-xl font-bold mb-6">Follow Us</h3>
                <p className="text-white/80 mb-6">
                  Join our community for daily updates and discussions
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <a href="#" className="bg-white/10 hover:bg-white/20 p-4 rounded-xl flex flex-col items-center justify-center transition-colors duration-300">
                    <Twitter className="w-6 h-6 mb-2" />
                    <span className="text-sm">Twitter</span>
                  </a>
                  <a href="#" className="bg-white/10 hover:bg-white/20 p-4 rounded-xl flex flex-col items-center justify-center transition-colors duration-300">
                    <Linkedin className="w-6 h-6 mb-2" />
                    <span className="text-sm">LinkedIn</span>
                  </a>
                  <a href="#" className="bg-white/10 hover:bg-white/20 p-4 rounded-xl flex flex-col items-center justify-center transition-colors duration-300">
                    <Instagram className="w-6 h-6 mb-2" />
                    <span className="text-sm">Instagram</span>
                  </a>
                  <a href="#" className="bg-white/10 hover:bg-white/20 p-4 rounded-xl flex flex-col items-center justify-center transition-colors duration-300">
                    <Youtube className="w-6 h-6 mb-2" />
                    <span className="text-sm">YouTube</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-orange-50 to-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Want to Contribute?
          </h2>
          <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
            Were always looking for industry experts to share their knowledge and insights with our community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Write for Us
            </button>
            <button className="bg-white border-2 border-orange-500 text-orange-600 font-bold px-8 py-4 rounded-xl hover:bg-orange-50 transition-all duration-300">
              View Guidelines
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;