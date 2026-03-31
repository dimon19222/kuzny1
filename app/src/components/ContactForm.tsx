import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Send, Check, Loader2 } from 'lucide-react';

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    comment: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    console.log('Form submitted:', formData);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', comment: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label
          htmlFor="name"
          className={`transition-all duration-200 ${
            focusedField === 'name' || formData.name
              ? 'text-forge-accent'
              : 'text-gray-600'
          }`}
        >
          Имя *
        </Label>
        <Input
          id="name"
          name="name"
          type="text"
          required
          value={formData.name}
          onChange={handleChange}
          onFocus={() => setFocusedField('name')}
          onBlur={() => setFocusedField(null)}
          className={`h-12 transition-all duration-200 border-gray-300 focus:border-forge-accent focus:ring-2 focus:ring-forge-accent/20 ${
            focusedField === 'name' ? 'border-forge-accent ring-2 ring-forge-accent/20' : ''
          }`}
          placeholder="Ваше имя"
        />
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="phone"
          className={`transition-all duration-200 ${
            focusedField === 'phone' || formData.phone
              ? 'text-forge-accent'
              : 'text-gray-600'
          }`}
        >
          Телефон *
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          required
          value={formData.phone}
          onChange={handleChange}
          onFocus={() => setFocusedField('phone')}
          onBlur={() => setFocusedField(null)}
          className={`h-12 transition-all duration-200 border-gray-300 focus:border-forge-accent focus:ring-2 focus:ring-forge-accent/20 ${
            focusedField === 'phone' ? 'border-forge-accent ring-2 ring-forge-accent/20' : ''
          }`}
          placeholder="+7 (999) 123-45-67"
        />
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="comment"
          className={`transition-all duration-200 ${
            focusedField === 'comment' || formData.comment
              ? 'text-forge-accent'
              : 'text-gray-600'
          }`}
        >
          Комментарий
        </Label>
        <Textarea
          id="comment"
          name="comment"
          rows={4}
          value={formData.comment}
          onChange={handleChange}
          onFocus={() => setFocusedField('comment')}
          onBlur={() => setFocusedField(null)}
          className={`transition-all duration-200 border-gray-300 focus:border-forge-accent focus:ring-2 focus:ring-forge-accent/20 resize-none ${
            focusedField === 'comment' ? 'border-forge-accent ring-2 ring-forge-accent/20' : ''
          }`}
          placeholder="Опишите ваш проект..."
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting || isSubmitted}
        className={`w-full h-14 text-lg font-semibold transition-all duration-300 ${
          isSubmitted
            ? 'bg-green-600 hover:bg-green-600'
            : 'bg-forge-accent hover:bg-forge-glow'
        }`}
        style={{
          boxShadow: isSubmitting
            ? 'none'
            : '0 4px 20px rgba(184, 92, 26, 0.4)',
        }}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Отправка...
          </>
        ) : isSubmitted ? (
          <>
            <Check className="w-5 h-5 mr-2" />
            Отправлено!
          </>
        ) : (
          <>
            <Send className="w-5 h-5 mr-2" />
            Отправить заявку
          </>
        )}
      </Button>
    </form>
  );
}
