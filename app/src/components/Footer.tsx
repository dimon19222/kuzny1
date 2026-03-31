import { FadeInView } from './FadeInView';
import { Phone, MapPin } from 'lucide-react';

const navLinks = [
  { label: 'Главная', href: '#hero' },
  { label: 'Изделия', href: '#services' },
  { label: 'Портфолио', href: '#portfolio' },
  { label: 'Контакты', href: '#contacts' },
];

const serviceLinks = [
  'Ворота и калитки',
  'Заборы и ограждения',
  'Лестницы и перила',
  'Элементы интерьера',
];

export function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-forge-dark text-white py-16">
      <div className="container mx-auto px-4">
        {/* Top border animation */}
        <div
          className="w-full h-px mb-12 bg-gradient-to-r from-transparent via-forge-accent to-transparent"
          style={{
            animation: 'scaleX 0.8s cubic-bezier(0.87, 0, 0.13, 1) forwards',
          }}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 - Logo & About */}
          <FadeInView delay={200}>
            <div>
              <h3 className="font-heading text-2xl font-bold mb-4 tracking-wider">
                Кузнеца "Сварог"
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Художественная ковка с 2010 года. Создаем уникальные металлические
                изделия по индивидуальным проектам.
              </p>
            </div>
          </FadeInView>

          {/* Column 2 - Navigation */}
          <FadeInView delay={300}>
            <div>
              <h4 className="font-heading text-lg font-semibold mb-4">
                Навигация
              </h4>
              <ul className="space-y-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-300 inline-block text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInView>

          {/* Column 3 - Services */}
          <FadeInView delay={400}>
            <div>
              <h4 className="font-heading text-lg font-semibold mb-4">
                Услуги
              </h4>
              <ul className="space-y-3">
                {serviceLinks.map((service) => (
                  <li key={service}>
                    <span className="text-gray-400 text-sm">{service}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInView>

          {/* Column 4 - Contact */}
          <FadeInView delay={500}>
            <div>
              <h4 className="font-heading text-lg font-semibold mb-4">
                Контакты
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="tel:+79527711900"
                    className="text-gray-400 hover:text-forge-accent transition-colors flex items-center gap-2 text-sm"
                  >
                    <Phone size={16} />
                    +7 (952) 771-19-00
                  </a>
                </li>
                
                <li className="flex items-start gap-2 text-gray-400 text-sm">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                  <span>изменить</span>
                </li>
              </ul>
            </div>
          </FadeInView>
        </div>

        {/* Copyright */}
        <FadeInView delay={700}>
          <div className="mt-12 pt-8 border-t border-white/10 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Кузница "Сварог". Все права защищены.
            </p>
          </div>
        </FadeInView>
      </div>

      <style>{`
        @keyframes scaleX {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </footer>
  );
}
