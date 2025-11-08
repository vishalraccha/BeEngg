import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight, Star, Users, Code, Zap } from 'lucide-react';
import Navigation from '@/components/Navigation';
import ParticleBackground from '@/components/ParticleBackground';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Full-Stack Development',
      description: 'Modern e-commerce solution with advanced inventory management, payment integration, and admin dashboard.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe API'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      stats: { users: '10K+', rating: 4.9, code: '50K+' },
      featured: true
    },
    {
      title: 'Smart Home IoT System',
      category: 'Hardware & Software',
      description: 'Complete IoT ecosystem for smart home automation with mobile app control and voice integration.',
      tech: ['Arduino', 'ESP32', 'React Native', 'Firebase'],
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
      stats: { users: '5K+', rating: 4.8, code: '30K+' }
    },
    {
      title: 'Brand Identity Suite',
      category: 'Brand Design',
      description: 'Complete brand identity design including logo, website, and marketing materials for tech startup.',
      tech: ['Adobe Creative Suite', 'Figma', 'React', 'Tailwind'],
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
      stats: { users: '2K+', rating: 5.0, code: '15K+' }
    },
    {
      title: 'School Management System',
      category: 'Management Software',
      description: 'Comprehensive school management platform with student tracking, grade management, and parent portal.',
      tech: ['Vue.js', 'Django', 'PostgreSQL', 'Docker'],
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop',
      stats: { users: '15K+', rating: 4.7, code: '75K+' }
    },
    {
      title: 'PCB Design Projects',
      category: 'Hardware Development',
      description: 'Custom PCB designs for various applications including sensor modules and control boards.',
      tech: ['KiCad', 'Altium', 'Eagle', 'SolidWorks'],
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=600&h=400&fit=crop',
      stats: { users: '1K+', rating: 4.9, code: '5K+' }
    },
    {
      title: 'Social Media Campaign',
      category: 'Digital Marketing',
      description: 'Multi-platform social media campaign with custom graphics, videos, and engagement strategies.',
      tech: ['After Effects', 'Photoshop', 'Analytics', 'Automation'],
      image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=600&h=400&fit=crop',
      stats: { users: '50K+', rating: 4.8, code: '10K+' }
    }
  ];

  const clients = [
    { name: 'TechCorp Inc.', logo: 'TC' },
    { name: 'Innovative Solutions', logo: 'IS' },
    { name: 'Future Systems Ltd.', logo: 'FS' },
    { name: 'Digital Dynamics', logo: 'DD' },
    { name: 'Smart Enterprises', logo: 'SE' },
    { name: 'Next Gen Tech', logo: 'NG' }
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <ParticleBackground />
      <Navigation />

      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl font-orbitron font-bold mb-6 animate-slide-up">
              Our <span className="gradient-text">Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
              Showcasing our expertise through successful projects across software, hardware, and design domains
            </p>
          </div>

          {/* Featured Project */}
          {projects.filter(p => p.featured).map((project, index) => (
            <div
              key={index}
              className="mb-20 animate-fade-in"
            >
              <div className="card-professional p-8 border-glow">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium mb-4">
                      <Star className="w-4 h-4" />
                      Featured Project
                    </div>
                    <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-4">
                      {project.title}
                    </h2>
                    <p className="text-primary text-lg font-medium mb-4">
                      {project.category}
                    </p>
                    <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-muted text-foreground text-sm rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center">
                        <div className="flex items-center justify-center text-primary mb-1">
                          <Users className="w-4 h-4 mr-1" />
                          <span className="font-bold text-lg">{project.stats.users}</span>
                        </div>
                        <p className="text-muted-foreground text-sm">Users</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center text-primary mb-1">
                          <Star className="w-4 h-4 mr-1" />
                          <span className="font-bold text-lg">{project.stats.rating}</span>
                        </div>
                        <p className="text-muted-foreground text-sm">Rating</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center text-primary mb-1">
                          <Code className="w-4 h-4 mr-1" />
                          <span className="font-bold text-lg">{project.stats.code}</span>
                        </div>
                        <p className="text-muted-foreground text-sm">Lines</p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button className="btn-primary group">
                        View Details
                        <ExternalLink className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <button className="btn-outline group">
                        <Github className="w-4 h-4 mr-2" />
                        Source
                      </button>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="aspect-video rounded-lg overflow-hidden glow">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-transparent rounded-xl blur-xl animate-glow-pulse" />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Projects Grid */}
          <div className="mb-20">
            <h2 className="text-3xl font-orbitron font-bold text-center mb-12">
              More Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.filter(p => !p.featured).map((project, index) => (
                <div
                  key={index}
                  className="card-professional overflow-hidden group animate-scale-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  <div className="p-6">
                    <p className="text-primary text-sm font-medium mb-2">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.tech.slice(0, 3).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-muted/50 text-foreground text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center text-primary">
                          <Users className="w-3 h-3 mr-1" />
                          {project.stats.users}
                        </span>
                        <span className="flex items-center text-primary">
                          <Star className="w-3 h-3 mr-1" />
                          {project.stats.rating}
                        </span>
                      </div>
                      <button className="text-primary hover:text-primary/80 transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Clients Section */}
          <div className="text-center mb-20">
            <h2 className="text-3xl font-orbitron font-bold mb-12">
              Trusted by <span className="gradient-text">Industry Leaders</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {clients.map((client, index) => (
                <div
                  key={index}
                  className="card-professional p-6 text-center group animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                    <span className="font-orbitron font-bold text-primary text-lg">
                      {client.logo}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">
                    {client.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="card-professional p-12 border-glow animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-6">
                Ready to Start Your <span className="gradient-text">Project</span>?
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Let's collaborate to bring your vision to life with our proven expertise and professional approach
              </p>
              <Link to="/contact" className="btn-primary group text-lg px-8 py-4">
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;