import { useState } from 'react';
import { PortfolioLightbox } from '@/components/PortfolioLightbox';
import { FadeInView } from '@/components/FadeInView';
import { AnimatedCard } from '@/components/AnimatedCard';
import { useInView } from '@/hooks/useInView';

const portfolioItems = [
  {
    id: 1,
    title: 'Кованые ворота',
    description: 'Входные группы любой сложности с уникальным дизайном',
    coverImage: '/photo/vorota.jpg',
    images: [
      '/photo/vorota.jpg',
      '/photo/vorota2.jpg'
    ]
  },
  {
    id: 2,
    title: 'Кованые перила',
    description: 'Безопасность и эстетика в каждой детали',
    coverImage: '/photo/lest.jpg',
    images: [
      '/photo/lest.jpg',
      '/photo/lest2.jpg',
      '/photo/lest3.jpg',
      '/photo/lest4.jpg',
    ]
  },
  {
    id: 3,
    title: 'Беседка с коваными элементами',
    description: 'Изящные садовые конструкции',
    coverImage: '/photo/besedkaK.jpg', 
    images: [
      '/photo/besedkaK.jpg',
    ]
  },
  {
    id: 4,
    title: 'Козырки',
    description: 'Защита от непогоды со стилем',
    coverImage: '/photo/kozirok.jpg', 
    images: [
      '/photo/kozirok.jpg',
      '/photo/kozirok2.jpg',
      '/photo/kozirok3.jpg',
    ]
  },
];

export function PortfolioSection() {
const [titleRef, isTitleInView] = useInView<HTMLDivElement>({ threshold: 0.3 });
const [lightboxOpen, setLightboxOpen] = useState(false);
const [currentItem, setCurrentItem] = useState<(typeof portfolioItems)[0] | null>(null);
const [currentImageIndex, setCurrentImageIndex] = useState(0);

const handleNext = () => {
  if (!currentItem) return;
  setCurrentImageIndex((prev) => (prev + 1) % currentItem.images.length);
};

const handlePrev = () => {
  if (!currentItem) return;
  setCurrentImageIndex((prev) => (prev - 1 + currentItem.images.length) % currentItem.images.length);
};

const handleOpenLightbox = (item: typeof portfolioItems[0]) => {
  setCurrentItem(item);
  setCurrentImageIndex(0);
  setLightboxOpen(true);
};

  return (
    <section id="portfolio" className="py-24 bg-forge-light">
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
            Некоторые примеры работ
          </h2>
          <FadeInView delay={200}>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Каждый проект — это уникальное произведение искусства, созданное с
              любовью к деталям
            </p>
          </FadeInView>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioItems.map((item, index) => (
            <FadeInView
              key={item.id}
              delay={200 + index * 150}
              direction="up"
            ><div onClick={() => handleOpenLightbox(item)}>
              <AnimatedCard className="group relative h-[400px] md:h-[500px] rounded-lg overflow-hidden cursor-pointer">
                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${item.coverImage})` }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-forge-dark/90 via-forge-dark/40 to-transparent transition-opacity duration-400 group-hover:opacity-90" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-400 group-hover:translate-y-[-8px]">
                  <h3 className="font-heading text-xl font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.description}
                  </p>

                  {/* Underline animation */}
                  <div className="mt-3 h-0.5 bg-forge-accent w-0 group-hover:w-16 transition-all duration-400" />
                </div>

                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-forge-accent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              </AnimatedCard>
              </div>
            </FadeInView>
          ))}
        </div>
      </div>
   <PortfolioLightbox
  currentItem={currentItem}
  currentImageIndex={currentImageIndex}
  isOpen={lightboxOpen}
  onClose={() => setLightboxOpen(false)}
  onNext={handleNext}
  onPrev={handlePrev}
/>
    </section>
  );
}