import { MessageCircle, Send as TelegramIcon, Instagram } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
}

const socials = [
  {
    name: 'WhatsApp',
    icon: MessageCircle,
    href: 'https://wa.me/79991234567',
    color: 'hover:text-green-500',
  },
  {
    name: 'Telegram',
    icon: TelegramIcon,
    href: 'https://t.me/kuznica',
    color: 'hover:text-blue-500',
  },
  {
    name: 'Instagram',
    icon: Instagram,
    href: 'https://instagram.com/kuznica',
    color: 'hover:text-pink-500',
  },
];

export function SocialLinks({ className, iconSize = 24 }: SocialLinksProps) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'text-gray-600 transition-all duration-300 hover:scale-110 hover:rotate-6',
            social.color
          )}
          aria-label={social.name}
        >
          <social.icon size={iconSize} />
        </a>
      ))}
    </div>
  );
}
