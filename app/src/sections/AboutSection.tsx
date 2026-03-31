import { FadeInView } from '@/components/FadeInView';
import { useInView } from '@/hooks/useInView';
import { FileText, Ruler, Factory, Shield } from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'Индивидуальный проект',
    description: 'Разработка уникального дизайна под ваши задачи',
  },
  {
    icon: Ruler,
    title: 'Выезд на замер',
    description: 'Бесплатный выезд специалиста на объект',
  },
  {
    icon: Factory,
    title: 'Собственное производство',
    description: 'Полный контроль качества на всех этапах',
  },
  {
    icon: Shield,
    title: 'Гарантия',
    description: 'До 5 лет гарантии на все изделия',
  },
];

export function AboutSection() {
  const [titleRef, isTitleInView] = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section id="about" className="py-24 bg-forge-light">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text */}
          <div>
            <div ref={titleRef}>
              <h2
                className="font-heading text-4xl md:text-5xl font-bold text-forge-dark mb-8 pb-3"
                style={{
                  clipPath: isTitleInView ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)',
                  transition: 'clip-path 0.8s cubic-bezier(0.87, 0, 0.13, 1)',
                }}
              >
                О мастерской
              </h2>
            </div>

            <FadeInView delay={200}>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Мы создаем уникальные металлические изделия с 2010 года. Каждый
                проект — это результат сочетания традиционных кузнечных техник и
                современного дизайна.
              </p>
            </FadeInView>

            <FadeInView delay={350}>
              <p className="text-gray-600 leading-relaxed">
                Работаем с черным и нержавеющим металлом, предлагаем полный цикл:
                от эскиза до монтажа. Выезд на замер, индивидуальный подход,
                гарантия качества.
              </p>
            </FadeInView>

            {/* Experience badge */}
            <FadeInView delay={500}>
              <div className="mt-10 inline-flex items-center gap-4 bg-white px-6 py-4 rounded-lg shadow-md">
                <div className="font-heading text-4xl font-bold text-forge-accent">
                  14+
                </div>
                <div className="text-sm text-gray-600">
                  лет опыта<br />в кузнечном деле
                </div>
              </div>
            </FadeInView>
          </div>

          {/* Right Column - Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <FadeInView
                key={feature.title}
                delay={500 + index * 100}
                direction="up"
              >
                <FeatureCard feature={feature} />
              </FadeInView>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface FeatureCardProps {
  feature: (typeof features)[0];
}

function FeatureCard({ feature }: FeatureCardProps) {
  const [cardRef, isInView] = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <div
      ref={cardRef}
      className="group p-6 bg-white rounded-lg border-l-0 hover:border-l-4 border-forge-accent transition-all duration-300 hover:bg-forge-accent/5 hover:shadow-lg"
      style={{
        opacity: isInView ? 1 : 0.8,
        transform: isInView ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      }}
    >
      <div className="mb-4 text-forge-accent group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
        <feature.icon size={32} strokeWidth={1.5} />
      </div>
      <h3 className="font-heading text-lg font-semibold text-forge-dark mb-2">
        {feature.title}
      </h3>
      <p className="text-gray-600 text-sm">{feature.description}</p>
    </div>
  );
}
