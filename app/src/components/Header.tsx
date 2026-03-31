import { useState, useEffect } from 'react';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Главная', href: '#hero' },
  { label: 'Изделия', href: '#services' },
  { label: 'Портфолио', href: '#portfolio' },
  { label: 'Контакты', href: '#contacts' },
];

export function Header() {
  const { isScrolled } = useScrollPosition();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-forge-dark/95 backdrop-blur-lg shadow-lg border-b border-forge-accent/30'
          : 'bg-transparent'
      )}
      style={{
        height: isScrolled ? '64px' : '80px',
      }}
    >
      <div className="container mx-auto px-4 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className={cn(
              'font-heading text-2xl font-bold text-white tracking-wider transition-all duration-800',
              isVisible ? 'opacity-100' : 'opacity-0',
              isScrolled && 'scale-90'
            )}
            style={{
              clipPath: isVisible ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.5s, transform 0.3s',
            }}
          >
            Кузнеца "Сварог"
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={cn(
                  'relative text-white/80 hover:text-white transition-all duration-300 text-sm font-medium',
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
                )}
                style={{
                  transitionDelay: `${200 + index * 80}ms`,
                }}
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-forge-accent transition-all duration-300 hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button
              className={cn(
                'bg-forge-accent hover:bg-forge-glow text-white font-semibold px-6 transition-all duration-600',
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-80'
              )}
              style={{
                transitionDelay: '600ms',
                boxShadow: '0 0 20px rgba(184, 92, 26, 0.4)',
              }}
              onClick={() => {
                const element = document.querySelector('#contacts');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Рассчитать проект
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden absolute top-full left-0 right-0 bg-forge-dark/98 backdrop-blur-lg border-t border-forge-accent/20 transition-all duration-300 overflow-hidden',
          isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <nav className="flex flex-col p-4 space-y-4">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-white/80 hover:text-forge-accent transition-colors py-2"
            >
              {item.label}
            </a>
          ))}
          <Button
            className="bg-forge-accent hover:bg-forge-glow text-white w-full mt-4"
            onClick={() => {
              setIsMobileMenuOpen(false);
              const element = document.querySelector('#contacts');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Рассчитать проект
          </Button>
        </nav>
      </div>
    </header>
  );
}
