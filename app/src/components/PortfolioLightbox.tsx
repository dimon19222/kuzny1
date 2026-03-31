import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface PortfolioItem {
  id: number;
  title: string;
  description: string;
  coverImage: string;
  images: string[];
}

interface PortfolioLightboxProps {
  currentItem: PortfolioItem | null;
  currentImageIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function PortfolioLightbox({
  currentItem,
  currentImageIndex,
  isOpen,
  onClose,
  onNext,
  onPrev,
}: PortfolioLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !currentItem) return null;

  const currentImage = currentItem.images[currentImageIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full mx-4 bg-forge-dark rounded-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
        >
          <X size={24} />
        </button>

        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors disabled:opacity-30"
          disabled={currentItem.images.length <= 1}
        >
          <ChevronLeft size={32} />
        </button>

        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors disabled:opacity-30"
          disabled={currentItem.images.length <= 1}
        >
          <ChevronRight size={32} />
        </button>

        <div className="relative h-[70vh] md:h-[80vh]">
          <div
            className="w-full h-full bg-contain bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${currentImage})` }}
          />
        </div>

        <div className="p-6 bg-forge-dark">
          <h3 className="font-heading text-2xl font-bold text-white mb-2">
            {currentItem.title}
          </h3>
          <p className="text-gray-300">
            {currentItem.description}
          </p>
          <div className="mt-4 text-sm text-gray-400">
            {currentImageIndex + 1} / {currentItem.images.length}
          </div>
        </div>
      </div>
    </div>
  );
}