import { FadeInView } from '@/components/FadeInView';
import { ContactForm } from '@/components/ContactForm';
import { useInView } from '@/hooks/useInView';
import { Phone, MapPin, } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    label: 'Телефон',
    value: '+7 (952) 771-19-00',
    href: 'tel:+79527711900',
  },
  {
    icon: MapPin,
    label: 'Адрес',
    value: 'изменить',
    href: null,
  },
 
];

export function ContactsSection() {
  const [titleRef, isTitleInView] = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section id="contacts" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div ref={titleRef} className="text-center mb-16">
          <h2
            className="font-heading text-4xl md:text-5xl font-bold text-forge-dark mb-4 pb-3"
            style={{
              clipPath: isTitleInView ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
              transition: 'clip-path 0.8s cubic-bezier(0.87, 0, 0.13, 1)',
            }}
          >
            Контакты
          </h2>
          <FadeInView delay={200}>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Свяжитесь для бесплатной консультации и расчета стоимости проекта
            </p>
          </FadeInView>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            {contactInfo.map((item, index) => (
              <FadeInView
                key={item.label}
                delay={150 + index * 70}
                direction="right"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-forge-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-forge-accent" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-forge-dark font-medium hover:text-forge-accent transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-forge-dark font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              </FadeInView>
            ))}

            
          </div>

          {/* Right Column - Form & Map */}
          <div className="lg:col-span-3 space-y-8">
            {/* Contact Form */}
            <FadeInView delay={300} direction="left">
              <div className="bg-forge-light p-8 rounded-lg">
                <h3 className="font-heading text-xl font-semibold text-forge-dark mb-6">
                  Оставить заявку
                </h3>
                <ContactForm />
              </div>
            </FadeInView>
          </div>
        </div>
      </div>
    </section>
  );
}
