import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Code, 
  Cpu, 
  Palette, 
  Headphones, 
  Globe, 
  Smartphone, 
  Database, 
  Settings, 
  CircuitBoard, 
  Wrench, 
  Megaphone, 
  Camera, 
  ArrowRight 
} from 'lucide-react';
import Navigation from '@/components/Navigation';
import ParticleBackground from '@/components/ParticleBackground';

const Services: React.FC = () => {
  const serviceCategories = [
    {
      title: 'Software Development',
      icon: <Code className="w-12 h-12" />,
      description: 'Cutting-edge software solutions with modern technologies',
      services: [
        {
          icon: <Globe className="w-6 h-6" />,
          name: 'Modern Websites',
          description: 'Responsive, fast, and SEO-optimized websites'
        },
        {
          icon: <Smartphone className="w-6 h-6" />,
          name: 'Custom Applications',
          description: 'Tailored apps for web, mobile, and desktop'
        },
        {
          icon: <Database className="w-6 h-6" />,
          name: 'Full-Stack Solutions',
          description: 'Complete end-to-end application development'
        },
        {
          icon: <Settings className="w-6 h-6" />,
          name: 'Management Systems',
          description: 'ERP, CRM, and business management tools'
        }
      ]
    },
    {
      title: 'Hardware Solutions',
      icon: <Cpu className="w-12 h-12" />,
      description: 'Professional hardware design and development services',
      services: [
        {
          icon: <CircuitBoard className="w-6 h-6" />,
          name: 'PCB Design',
          description: 'Custom circuit board design and prototyping'
        },
        {
          icon: <Wrench className="w-6 h-6" />,
          name: 'School Projects',
          description: 'Academic project development and support'
        },
        {
          icon: <Cpu className="w-6 h-6" />,
          name: 'Hardware Solutions',
          description: 'Embedded systems and IoT development'
        },
        {
          icon: <Settings className="w-6 h-6" />,
          name: 'System Integration',
          description: 'Complete hardware-software integration'
        }
      ]
    },
    {
      title: 'Brand Building',
      icon: <Palette className="w-12 h-12" />,
      description: 'Creative branding and marketing solutions',
      services: [
        {
          icon: <Palette className="w-6 h-6" />,
          name: 'Logo Design',
          description: 'Professional logo and brand identity design'
        },
        {
          icon: <Megaphone className="w-6 h-6" />,
          name: 'Social Media Strategy',
          description: 'Comprehensive social media marketing plans'
        },
        {
          icon: <Camera className="w-6 h-6" />,
          name: 'Content Creation',
          description: 'Festival templates and post editing'
        },
        {
          icon: <Globe className="w-6 h-6" />,
          name: 'Digital Marketing',
          description: 'Complete digital marketing solutions'
        }
      ]
    },
    {
      title: 'Technical Support',
      icon: <Headphones className="w-12 h-12" />,
      description: 'Expert technical support across all domains',
      services: [
        {
          icon: <Headphones className="w-6 h-6" />,
          name: '24/7 Support',
          description: 'Round-the-clock technical assistance'
        },
        {
          icon: <Settings className="w-6 h-6" />,
          name: 'System Maintenance',
          description: 'Ongoing maintenance and optimization'
        },
        {
          icon: <Code className="w-6 h-6" />,
          name: 'Code Review',
          description: 'Professional code auditing and optimization'
        },
        {
          icon: <Wrench className="w-6 h-6" />,
          name: 'Troubleshooting',
          description: 'Quick issue resolution and fixes'
        }
      ]
    }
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
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
              Comprehensive technology solutions designed to elevate your business and bring your vision to life
            </p>
          </div>

          {/* Services Grid */}
          <div className="space-y-20">
            {serviceCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className="animate-fade-in"
                style={{ animationDelay: `${categoryIndex * 200}ms` }}
              >
                {/* Category Header */}
                <div className="text-center mb-12">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-primary/10 border border-primary/30 rounded-full mb-6 glow-soft">
                    <div className="text-primary">
                      {category.icon}
                    </div>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-4">
                    {category.title}
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    {category.description}
                  </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {category.services.map((service, serviceIndex) => (
                    <div
                      key={serviceIndex}
                      className="card-professional p-6 group animate-scale-in"
                      style={{ animationDelay: `${(categoryIndex * 200) + (serviceIndex * 100)}ms` }}
                    >
                      <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                        {service.icon}
                      </div>
                      <h3 className="text-lg font-semibold mb-3 text-foreground">
                        {service.name}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center">
            <div className="card-professional p-12 border-glow animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-orbitron font-bold mb-6">
                Need a Custom <span className="gradient-text">Solution</span>?
              </h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Don't see exactly what you're looking for? We specialize in creating custom solutions 
                tailored to your specific needs and requirements.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link to="/contact" className="btn-primary group">
                  Discuss Your Project
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/projects" className="btn-outline">
                  View Our Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;