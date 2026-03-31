import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { SparkCanvas } from '@/components/SparkCanvas';
import { ChevronRight } from 'lucide-react';

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleCTAClick = () => {
    const element = document.querySelector('#contacts');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-forge-dark"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse at center, rgba(184, 92, 26, 0.15) 0%, transparent 50%),
            linear-gradient(180deg, #1e1e1e 0%, #121212 100%)
          `,
        }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Spark particles */}
      <SparkCanvas />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            <span
              className="block overflow-hidden pb-3"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(100%)',
                transition: 'all 0.8s cubic-bezier(0.87, 0, 0.13, 1) 0.3s',
              }}
            >
              Художественная ковка
            </span>
            <span
              className="block overflow-hidden text-forge-accent -mt-2"
              style={{
                opacity: isLoaded ? 1 : 0,
                transform: isLoaded ? 'translateY(0)' : 'translateY(100%)',
                transition: 'all 0.8s cubic-bezier(0.87, 0, 0.13, 1) 0.5s',
              }}
            >
              Индивидуальные изделия из металла
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(40px)',
              transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.9s',
            }}
          >
            Ворота, заборы, лестницы, беседки, элементы интерьера — ручная ковка
            под ваш проект
          </p>

          {/* CTA Button */}
          <div
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'scale(1)' : 'scale(0)',
              transition: 'all 0.7s cubic-bezier(0.68, -0.55, 0.265, 1.55) 1.1s',
            }}
          >
            <Button
              size="lg"
              onClick={handleCTAClick}
              className="bg-forge-accent hover:bg-forge-glow text-white font-semibold text-lg px-8 py-6 h-auto group animate-glow-pulse"
            >
              Рассчитать проект
              <ChevronRight
                size={20}
                className="ml-2 transition-transform group-hover:translate-x-1"
              />
            </Button>
          </div>

          {/* Stats */}
          <div
            className="mt-20 grid grid-cols-3 gap-8 max-w-xl mx-auto"
            style={{
              opacity: isLoaded ? 1 : 0,
              transition: 'opacity 0.8s ease 1.4s',
            }}
          >
            {[
              { value: '14+', label: 'лет опыта' },
              { value: '500+', label: 'проектов' },
              { value: '100%', label: 'качество' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-3xl sm:text-4xl font-bold text-forge-accent">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-forge-dark to-transparent z-10" />
    </section>
  );
}
