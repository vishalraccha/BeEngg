import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Code, Cpu, Palette, Headphones, Mail, Phone, MapPin, User, MessageSquare, Send, ExternalLink, Globe, Smartphone, Zap, Shield, Briefcase, PenTool, Users, Database, Cloud, Rocket, Code2, TrendingUp } from 'lucide-react';
import ParticleBackground from '@/components/ParticleBackground';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import logo from '@/assets/logo-new.png';

const Home: React.FC = () => {
  const servicesReveal = useScrollReveal();
  const projectsReveal = useScrollReveal();
  const packagesReveal = useScrollReveal();
  const contactReveal = useScrollReveal();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const services = [
    {
      icon: <Code className="w-10 h-10" />,
      category: "Software Development",
      services: [
        { name: "Dynamic & Responsive Websites", icon: <Globe className="w-6 h-6" /> },
        { name: "AI-Powered Applications", icon: <Zap className="w-6 h-6" /> },
        { name: "E-Commerce Platforms", icon: <Briefcase className="w-6 h-6" /> },
        { name: "ERP & Business Management Solutions", icon: <Database className="w-6 h-6" /> },
        { name: "Professional Portfolios", icon: <User className="w-6 h-6" /> }
      ]
    },
    {
      icon: <Cpu className="w-10 h-10" />,
      category: "Hardware & IoT",
      services: [
        { name: "IoT Solutions & Integrations", icon: <Smartphone className="w-6 h-6" /> },
        { name: "Smart Devices & Automation", icon: <Zap className="w-6 h-6" /> },
        { name: "Embedded Systems Development", icon: <Cpu className="w-6 h-6" /> },
        { name: "PCB Design & Prototyping", icon: <Code className="w-6 h-6" /> },
        { name: "Academic & Industrial Projects", icon: <Briefcase className="w-6 h-6" /> }
      ]
    },
    {
      icon: <PenTool className="w-10 h-10" />,
      category: "Brand Building & Digital Marketing",
      services: [
        { name: "Digital Marketing Campaigns", icon: <Rocket className="w-6 h-6" /> },
        { name: "Social Media Setup & Management", icon: <Users className="w-6 h-6" /> },
        { name: "E-Commerce Growth Support", icon: <Briefcase className="w-6 h-6" /> },
        { name: "Creative Posts & Templates", icon: <Palette className="w-6 h-6" /> },
        { name: "Logo Design & Brand Identity", icon: <PenTool className="w-6 h-6" /> }
      ]
    },
    {
      icon: <Shield className="w-10 h-10" />,
      category: "Technical Support",
      services: [
        { name: "Software, Hardware & Network Support", icon: <Shield className="w-6 h-6" /> },
        { name: "End-to-End Troubleshooting", icon: <Headphones className="w-6 h-6" /> },
        { name: "Project Deployment Assistance", icon: <Cloud className="w-6 h-6" /> },
        { name: "Business & Startup Tech Consulting", icon: <Briefcase className="w-6 h-6" /> },
        { name: "24/7 Technical Assistance", icon: <Shield className="w-6 h-6" /> }
      ]
    }
  ];

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with advanced analytics and payment integration.',
      tech: 'React, Node.js, MongoDB',
      image: '🛒'
    },
    {
      title: 'IoT Smart Home System',
      description: 'Complete home automation system with mobile app and web dashboard.',
      tech: 'Arduino, React Native, Firebase',
      image: '🏠'
    },
    {
      title: 'Brand Identity Suite',
      description: 'Complete rebranding for tech startup including logo, website, and marketing materials.',
      tech: 'Adobe Creative Suite, React',
      image: '🎨'
    },
    {
      title: 'School Management System',
      description: 'Comprehensive educational management platform for institutions.',
      tech: 'React, Express.js, PostgreSQL',
      image: '🎓'
    }
  ];

  const landingWebsitePackages = [
    {
      name: 'Starter Spark',
      icon: '✨',
      price: '7500',
      originalPrice: '9000',
      features: [
        '5 pages website',
        'Responsive website',
        '1yr free custom domain',
        '1 Year Free Cloud Hosting',
        'Social media integration',
        'Call button integration',
        'Multimedia integration',
        'Inquiry Form'
      ]
    },
    {
      name: 'Growth Ignite',
      icon: '🚀',
      price: '15500',
      originalPrice: '19000',
      popular: true,
      features: [
        '5-10 pages website',
        'Responsive website',
        '1yr free custom domain',
        '2 Year Free Cloud Hosting',
        'Social media integration',
        'Call button integration',
        'Multimedia integration',
        'Premium Logo',
        'Inquiry Form'
      ]
    },
    {
      name: 'Brand Dominator',
      icon: '📈',
      price: '21500',
      originalPrice: '26000',
      features: [
        'Pages as per requested',
        'Customizable website',
        '1yr free custom domain',
        '3 Year Free Cloud Hosting',
        'AI chat bot',
        'Social media integration',
        'Call button integration',
        'Multimedia integration',
        'Premium Logo',
        'Inquiry Form'
      ]
    }
  ];

  const digitalEditingPackages = [
    {
      name: 'Festival Spark',
      icon: '✨',
      price: '5500',
      originalPrice: '7000',
      features: [
        'All Festival posts',
        'Multi-size posts',
        'Animated post reels',
        'Festival Sell designs',
        'Attractive Designs',
        'Product featuring'
      ]
    },
    {
      name: 'Monthly Ignite',
      icon: '🚀',
      price: '6599',
      originalPrice: '8500',
      popular: true,
      features: [
        '16 premium posts (Weekly 4)',
        '4-5 animated reels/videos',
        'Custom brand hashtags',
        'Social media platform optimization',
        'Trending content creation',
        'Engagement-focused captions'
      ]
    },
    {
      name: 'On Demand Dominator',
      icon: '📈',
      price: '7500',
      originalPrice: '9500',
      features: [
        'Max 28 premium posts',
        'Max 10 animated reels/videos',
        'Data-driven content strategy',
        'Personalized client messaging',
        'Competitor analysis',
        'Strategic posting times'
      ]
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      alert('Please fill in all fields');
      return;
    }
    
    // Create WhatsApp message with proper formatting
    const message = `Hello BeEngg.space!\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage: ${formData.message}\n\nLooking forward to hearing from you!`;
    
    // Encode the message properly for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919022532974?text=${encodedMessage}`;
    
    // Open WhatsApp
    const newWindow = window.open(whatsappUrl, '_blank');
    
    // Reset form only after successfully opening WhatsApp
    if (newWindow) {
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
      }, 500);
    }
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <ParticleBackground />
      
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="text-2xl font-bold glow-text">BeEngg.space</div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-muted-foreground hover:text-primary transition-colors">Home</button>
              <button onClick={() => scrollToSection('services')} className="text-muted-foreground hover:text-primary transition-colors">Services</button>
              <button onClick={() => scrollToSection('projects')} className="text-muted-foreground hover:text-primary transition-colors">Projects</button>
              <button onClick={() => scrollToSection('packages')} className="text-muted-foreground hover:text-primary transition-colors">Packages</button>
              <button onClick={() => scrollToSection('contact')} className="btn-primary">Get Started</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Content */}
            <div className="text-left animate-fade-in">
              <div className="mb-6">
              <img
                src={logo}
                alt="BeEngg.space"
                className="h-[115px] w-auto"
              />
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-grotesk font-bold mb-6 animate-slide-up">
                <span className="text-foreground">Engineering</span>
                <br />
                <span className="gradient-text">Excellence</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed font-grotesk">
                Where <span className="text-accent font-semibold">ideas become reality</span> through cutting-edge technology, 
                professional craftsmanship, and innovative solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 animate-scale-in">
                <button onClick={() => scrollToSection('services')} className="btn-primary group flex items-center justify-center">
                  <Sparkles className="mr-2 w-5 h-5" />
                  Explore Services
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button onClick={() => scrollToSection('projects')} className="btn-outline flex items-center justify-center">
                  <ExternalLink className="mr-2 w-5 h-5" />
                  View Projects
                </button>
              </div>
            </div>

            {/* Right Side - Advanced Tech Animation */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative w-full h-[500px] flex items-center justify-center">
                {/* Advanced Tech Ecosystem */}
                <div className="relative w-full h-full">
                  {/* Central Hub - Brain/Network */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 group cursor-pointer z-20">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-primary rounded-2xl opacity-20 group-hover:opacity-40 transition-all duration-500" />
                    <div className="absolute inset-2 bg-background border-2 border-primary/30 rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:border-primary/60 group-hover:scale-110 transition-all duration-300">
                      <Code2 className="w-12 h-12 text-primary animate-pulse group-hover:animate-none" />
                    </div>
                    {/* Central label on hover */}
                    <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                      <span className="text-sm font-semibold text-primary bg-background/90 px-3 py-1 rounded-full border border-primary/20">
                        Core Platform
                      </span>
                    </div>
                  </div>

                  {/* Floating Tech Icons - Circular Layout with Enhanced Interactions */}
                  {[
                    { icon: Cpu, angle: 0, delay: 0, label: "AI Power", desc: "Machine Learning" },
                    { icon: Zap, angle: 60, delay: 0.5, label: "Automation", desc: "Smart Systems" },
                    { icon: Users, angle: 120, delay: 1, label: "Team Work", desc: "Collaboration" },
                    { icon: Globe, angle: 180, delay: 1.5, label: "Web Apps", desc: "Global Reach" },
                    { icon: Smartphone, angle: 240, delay: 2, label: "IoT", desc: "Smart Devices" },
                    { icon: TrendingUp, angle: 300, delay: 2.5, label: "Growth", desc: "Scale Up" }
                  ].map((item, i) => {
                    const radius = 190;
                    const x = Math.cos((item.angle * Math.PI) / 180) * radius;
                    const y = Math.sin((item.angle * Math.PI) / 180) * radius;
                    const Icon = item.icon;
                    
                    return (
                      <div
                        key={i}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                        style={{
                          animation: `float ${8 + i * 1}s ease-in-out infinite`,
                          animationDelay: `${item.delay}s`
                        }}
                      >
                        <div
                          className="relative"
                          style={{
                            transform: `translate(${x}px, ${y}px)`
                          }}
                        >
                          <div className="relative group cursor-pointer">
                            {/* Glowing background on hover */}
                            <div className="absolute inset-0 bg-primary/20 rounded-lg blur-md group-hover:bg-primary/50 group-hover:blur-xl transition-all duration-500" />
                            
                            {/* Main icon container */}
                            <div className="relative bg-background/80 backdrop-blur-sm border border-primary/20 rounded-lg p-4 shadow-lg hover:shadow-glow transition-all duration-300 group-hover:scale-125 group-hover:border-primary/60 group-hover:bg-background/95">
                              <Icon className="w-6 h-6 text-primary group-hover:text-accent transition-colors duration-300" />
                            </div>
                            
                            {/* Label below icon */}
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-primary/70 whitespace-nowrap group-hover:text-primary transition-all duration-300">
                              {item.label}
                            </div>
                            
                            {/* Tooltip on hover */}
                            <div className="absolute top-full mt-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 z-50">
                              <div className="bg-background/95 backdrop-blur-md border border-primary/40 rounded-lg px-4 py-2 shadow-xl whitespace-nowrap">
                                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                                <p className="text-xs text-muted-foreground">{item.desc}</p>
                              </div>
                            </div>

                            {/* Pulse ring on hover */}
                            <div className="absolute inset-0 rounded-lg border-2 border-primary/0 group-hover:border-primary/40 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-700" />
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Connecting Lines - Animated with hover effect */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <defs>
                      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
                        <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
                      </linearGradient>
                      <linearGradient id="lineGradientHover" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                        <stop offset="50%" stopColor="hsl(var(--accent))" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                      </linearGradient>
                    </defs>
                    {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                      const radius = 190;
                      const x = Math.cos((angle * Math.PI) / 180) * radius + 250;
                      const y = Math.sin((angle * Math.PI) / 180) * radius + 250;
                      return (
                        <line
                          key={i}
                          x1="250"
                          y1="250"
                          x2={x}
                          y2={y}
                          stroke="url(#lineGradient)"
                          strokeWidth="1.5"
                          className="animate-pulse hover:stroke-[3] transition-all duration-300"
                          style={{ animationDelay: `${i * 0.2}s` }}
                        />
                      );
                    })}
                  </svg>

                  {/* Orbital rings - Much slower and no overlap */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] border border-primary/10 rounded-full animate-[spin_180s_linear_infinite]" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] border border-primary/5 rounded-full animate-[spin_240s_linear_infinite_reverse]" />

                  {/* Enhanced Data Particles with interaction */}
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={`particle-${i}`}
                      className="absolute w-1.5 h-1.5 bg-primary/50 rounded-full hover:bg-accent hover:w-2 hover:h-2 transition-all duration-300 cursor-pointer hover:shadow-glow"
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
                        animationDelay: `${Math.random() * 2}s`
                      }}
                    />
                  ))}

                  {/* Static Code Snippets with hover - Professional */}
                  <div className="absolute top-12 right-12 opacity-20 hover:opacity-60 transition-all duration-500 cursor-pointer group">
                    <div className="text-xs font-mono text-primary space-y-1 group-hover:scale-110 transition-transform duration-300 animate-pulse">
                      <div>&lt;AI /&gt;</div>
                      <div>{'{ automation }'}</div>
                      <div>const future</div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-12 left-12 opacity-20 hover:opacity-60 transition-all duration-500 cursor-pointer group">
                    <div className="text-xs font-mono text-primary space-y-1 group-hover:scale-110 transition-transform duration-300 animate-pulse">
                      <div>const innovate</div>
                      <div>= () =&gt; {'{}'}</div>
                      <div>&lt;/IoT&gt;</div>
                    </div>
                  </div>

                  {/* Corner tech badges with hover effect */}
                  <div className="absolute top-8 left-8 group cursor-pointer">
                    <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm border border-primary/20 rounded-full px-3 py-1.5 hover:border-primary/50 hover:shadow-glow transition-all duration-300 group-hover:scale-110">
                      <Database className="w-3 h-3 text-primary group-hover:animate-pulse" />
                      <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">Database</span>
                    </div>
                  </div>

                  <div className="absolute bottom-8 right-8 group cursor-pointer">
                    <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm border border-primary/20 rounded-full px-3 py-1.5 hover:border-primary/50 hover:shadow-glow transition-all duration-300 group-hover:scale-110">
                      <Cloud className="w-3 h-3 text-primary group-hover:animate-pulse" />
                      <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">Cloud</span>
                    </div>
                  </div>

                  <div className="absolute top-8 right-24 group cursor-pointer">
                    <div className="flex items-center gap-2 bg-background/80 backdrop-blur-sm border border-primary/20 rounded-full px-3 py-1.5 hover:border-primary/50 hover:shadow-glow transition-all duration-300 group-hover:scale-110">
                      <Shield className="w-3 h-3 text-primary group-hover:animate-pulse" />
                      <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">Secure</span>
                    </div>
                  </div>
                 </div>
               </div>
             </div>
           </div>
         </div>
       </section>

      {/* Services Section */}
      <section 
        ref={servicesReveal.ref}
        id="services" 
        className={`py-20 px-4 sm:px-6 lg:px-8 bg-muted/20 ${servicesReveal.isVisible ? 'scroll-reveal' : ''}`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Sparkles className="w-4 h-4" />
              <span className="font-medium">Services & Solutions</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-grotesk font-bold mb-6">
              Comprehensive <span className="gradient-text">Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From cutting-edge software to advanced hardware, we deliver excellence across all technology domains.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="card-professional p-6 group animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="text-primary flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                      {service.category}
                    </h3>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {service.services.map((subService, sIndex) => (
                    <div
                      key={sIndex}
                      className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30 hover:bg-primary/5 transition-colors group-hover:translate-x-1"
                      style={{ transitionDelay: `${sIndex * 50}ms` }}
                    >
                      <div className="text-primary/70 flex-shrink-0">
                        {subService.icon}
                      </div>
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors text-sm">
                        {subService.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section 
        ref={projectsReveal.ref}
        id="projects" 
        className={`py-20 px-4 sm:px-6 lg:px-8 ${projectsReveal.isVisible ? 'scroll-reveal' : ''}`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <Rocket className="w-4 h-4" />
              <span className="font-medium">Portfolio</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-grotesk font-bold mb-6">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover our latest innovations and successful project deliveries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="card-professional p-6 group animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-5xl mb-6 text-center group-hover:scale-105 transition-transform duration-300">{project.image}</div>
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-primary font-medium bg-primary/10 px-3 py-1 rounded-full">{project.tech}</span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Landing Website Packages Section */}
      <section 
        ref={packagesReveal.ref}
        id="packages" 
        className={`py-20 px-4 sm:px-6 lg:px-8 bg-muted/20 ${packagesReveal.isVisible ? 'scroll-reveal' : ''}`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4 animate-fade-in">
              <Globe className="w-4 h-4" />
              <span className="font-medium">Landing Website Service</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-grotesk font-bold mb-6 animate-slide-up">
              Professional <span className="gradient-text">Website Packages</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
              Choose the perfect package to establish your online presence with stunning, responsive websites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
            {landingWebsitePackages.map((pkg, index) => (
              <div
                key={index}
                className={`card-professional p-8 group relative overflow-hidden animate-fade-in hover:scale-105 transition-all duration-500 ${pkg.popular ? 'ring-2 ring-primary shadow-lg shadow-primary/20' : ''}`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-primary to-accent text-primary-foreground px-4 py-1 text-sm font-semibold rounded-bl-lg">
                    Popular
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{pkg.icon}</div>
                  <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <span className="text-4xl font-bold gradient-text">₹{pkg.price}</span>
                    <span className="text-lg text-muted-foreground line-through">₹{pkg.originalPrice}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">One-time payment</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, fIndex) => (
                    <li 
                      key={fIndex} 
                      className="flex items-start space-x-3 text-muted-foreground group-hover:translate-x-1 transition-transform duration-300"
                      style={{ transitionDelay: `${fIndex * 50}ms` }}
                    >
                      <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full btn-primary group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4 inline group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

          {/* Digital Editing Packages */}
          <div className="text-center mb-16 mt-20">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4 animate-fade-in">
              <Palette className="w-4 h-4" />
              <span className="font-medium">Digital Editing Service</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-grotesk font-bold mb-6 animate-slide-up">
              Creative <span className="gradient-text">Content Packages</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
              Elevate your brand with professional digital content and engaging social media posts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {digitalEditingPackages.map((pkg, index) => (
              <div
                key={index}
                className={`card-professional p-8 group relative overflow-hidden animate-fade-in hover:scale-105 transition-all duration-500 ${pkg.popular ? 'ring-2 ring-primary shadow-lg shadow-primary/20' : ''}`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-primary to-accent text-primary-foreground px-4 py-1 text-sm font-semibold rounded-bl-lg">
                    Popular
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{pkg.icon}</div>
                  <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <span className="text-4xl font-bold gradient-text">₹{pkg.price}</span>
                    <span className="text-lg text-muted-foreground line-through">₹{pkg.originalPrice}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Monthly package</p>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, fIndex) => (
                    <li 
                      key={fIndex} 
                      className="flex items-start space-x-3 text-muted-foreground group-hover:translate-x-1 transition-transform duration-300"
                      style={{ transitionDelay: `${fIndex * 50}ms` }}
                    >
                      <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full btn-primary group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4 inline group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        ref={contactReveal.ref}
        id="contact" 
        className={`py-20 px-4 sm:px-6 lg:px-8 ${contactReveal.isVisible ? 'scroll-reveal' : ''}`}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <MessageSquare className="w-4 h-4" />
              <span className="font-medium">Get In Touch</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-grotesk font-bold mb-6">
              Ready to Build Something <span className="gradient-text">Amazing</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Let's transform your ideas into reality with our professional engineering solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="card-professional p-8">
              <h3 className="text-2xl font-semibold mb-6 text-foreground">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Your Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-foreground placeholder-muted-foreground transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-foreground placeholder-muted-foreground transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-foreground placeholder-muted-foreground transition-colors resize-none"
                    placeholder="Describe your project requirements, timeline, and any specific needs..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary group flex items-center justify-center"
                >
                  <Send className="mr-2 w-5 h-5" />
                  Send Message via WhatsApp
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="card-professional p-8">
                <h3 className="text-2xl font-semibold mb-6 text-foreground">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <a href="tel:+919022532974" className="text-muted-foreground hover:text-primary transition-colors">
                        +91 90225 32974
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <a href="mailto:beengg.space@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                        beengg.space@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Location</p>
                      <p className="text-muted-foreground">Available Worldwide</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-professional p-8 text-center">
                <h4 className="text-xl font-semibold mb-4 text-foreground">Ready to Get Started?</h4>
                <p className="text-muted-foreground mb-6">
                  Join 100+ satisfied clients who trust BeEngg.space for their technology needs.
                </p>
                <button
                  onClick={() => window.open('https://wa.me/919022532974', '_blank')}
                  className="btn-primary inline-flex items-center"
                >
                  <Rocket className="mr-2 w-5 h-5" />
                  Start Your Project
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/20 border-t border-border/50">
        <div className="max-w-7xl mx-auto text-center">
          <img 
            src={logo} 
            alt="BeEngg.space" 
            className="h-12 w-auto mx-auto mb-6"
          />
          <p className="text-muted-foreground mb-4">
            © 2025 BeEngg.space. All rights reserved. Engineering Excellence in Every Project.
          </p>
          <p className="text-sm text-muted-foreground">
            Professional Software Development • Hardware Solutions • Brand Building • Technical Support
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;