import React, { useState, useEffect } from 'react';

interface LoadingIntroProps {
  onComplete: () => void;
}

const LoadingIntro: React.FC<LoadingIntroProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const letters = ['B', 'E', 'E', 'N', 'G', 'G'];

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onComplete(), 500);
    }, 3500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-500 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        background: 'linear-gradient(135deg, hsl(var(--background)) 0%, hsl(222 47% 11%) 100%)'
      }}
    >
      {/* Animated Background Gradient Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center">
        {/* Letter Animation Container */}
        <div className="flex items-center justify-center space-x-4 md:space-x-8 mb-8 relative">
          {letters.map((letter, index) => (
            <div
              key={index}
              className="letter-animate"
              style={{
                animationDelay: `${index * 0.15}s`
              }}
            >
              <span 
                className="text-6xl md:text-8xl font-bold text-foreground tracking-wider relative"
                style={{
                  textShadow: `
                    0 0 20px hsl(var(--primary) / 0.5),
                    0 0 40px hsl(var(--primary) / 0.3),
                    0 0 60px hsl(var(--primary) / 0.2)
                  `
                }}
              >
                {letter}
              </span>
            </div>
          ))}
        </div>

        {/* Glowing Arc Animation */}
        <div className="relative w-[500px] h-32 flex items-center justify-center">
          <svg 
            className="absolute inset-0 w-full h-full" 
            viewBox="0 0 500 120"
            style={{
              filter: 'drop-shadow(0 0 20px hsl(var(--primary) / 0.6))'
            }}
          >
            {/* Main glowing arc */}
            <path
              d="M 50 100 Q 250 20, 450 100"
              fill="none"
              stroke="url(#arcGradient)"
              strokeWidth="3"
              strokeLinecap="round"
              className="arc-draw"
            />
            
            {/* Secondary arc for depth */}
            <path
              d="M 50 100 Q 250 20, 450 100"
              fill="none"
              stroke="url(#arcGradient2)"
              strokeWidth="6"
              strokeLinecap="round"
              className="arc-draw"
              style={{ animationDelay: '0.2s' }}
            />

            <defs>
              <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
                <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="arcGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
                <stop offset="50%" stopColor="hsl(var(--accent))" stopOpacity="0.4" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>

          {/* Glowing particles along the arc */}
          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
            const x = 50 + (450 - 50) * t;
            const y = 100 - 80 * Math.sin(Math.PI * t);
            return (
              <div
                key={i}
                className="absolute w-3 h-3 bg-primary rounded-full animate-glow-pulse"
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                  animationDelay: `${i * 0.2}s`,
                  boxShadow: '0 0 20px hsl(var(--primary))'
                }}
              />
            );
          })}
        </div>

        {/* Tagline */}
        <div className="mt-8 opacity-0 animate-fade-in" style={{ animationDelay: '2s', animationFillMode: 'forwards' }}>
          <p className="text-xl md:text-2xl text-muted-foreground font-grotesk tracking-wide">
            Way Towards Technology
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingIntro;