import { FadeInView } from '@/components/FadeInView';
import { ServiceIcon } from '@/components/ServiceIcon';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/lib/utils';

const services = [
  {
    id: 1,
    title: 'Ворота и калитки',
    description: 'Входные группы с индивидуальным дизайном',
    icon: 'gate' as const,
  },
  {
    id: 2,
    title: 'Заборы и ограждения',
    description: 'Периметральные и декоративные решения',
    icon: 'fence' as const,
  },
  {
    id: 3,
    title: 'Лестницы и перила',
    description: 'Внутренние и наружные конструкции',
    icon: 'stairs' as const,
  },
  {
    id: 4,
    title: 'Навесы и козырьки',
    description: 'Защита от непогоды со стилем',
    icon: 'canopy' as const,
  },
  {
    id: 5,
    title: 'Беседки и мангалы',
    description: 'Садовая архитектура и очаги',
    icon: 'gazebo' as const,
  },
  {
    id: 6,
    title: 'Элементы интерьера',
    description: 'Каминные решетки, светильники, мебель',
    icon: 'interior' as const,
  },
];

export function ServicesSection() {
  const [titleRef, isTitleInView] = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section id="services" className="py-24 bg-white">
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
            Что мы изготавливаем
          </h2>
          <FadeInView delay={200}>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Полный спектр кузнечных услуг — от проектирования до монтажа
            </p>
          </FadeInView>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <FadeInView
              key={service.id}
              delay={100 + index * 80}
              direction="up"
            >
              <ServiceCard service={service} index={index} />
            </FadeInView>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  service: (typeof services)[0];
  index: number;
}

function ServiceCard({ service, index }: ServiceCardProps) {
  const [cardRef, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div
      ref={cardRef}
      className={cn(
        'group p-8 bg-white border border-gray-200 rounded-lg transition-all duration-300 cursor-pointer',
        'hover:border-forge-accent hover:-translate-y-2 hover:shadow-xl'
      )}
      style={{
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
      }}
    >
      {/* Icon */}
      <div className="mb-6">
        <ServiceIcon type={service.icon} />
      </div>

      {/* Content */}
      <h3 className="font-heading text-xl font-semibold text-forge-dark mb-3 group-hover:text-forge-accent transition-colors">
        {service.title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">
        {service.description}
      </p>

      {/* Animated border on hover */}
      <div
        className="mt-6 h-0.5 bg-forge-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left"
        style={{
          transitionDelay: isInView ? `${index * 50}ms` : '0ms',
        }}
      />
    </div>
  );
}
