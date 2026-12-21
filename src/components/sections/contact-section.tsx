'use client';

import { useState, type FormEvent } from 'react';
import { usePathname } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Send } from 'lucide-react';

type FieldName = 'name' | 'email' | 'message';
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const EMPTY_VALUES: FormValues = { name: '', email: '', message: '' };

// Plain validation instead of react-hook-form + zod, to keep the page's JS small.
function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'O nome deve ter pelo menos 2 caracteres.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Por favor, insira um email válido.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'A mensagem deve ter pelo menos 10 caracteres.';
  }
  return errors;
}

interface ContactSectionProps {
  title?: string;
  description?: string | null;
}

export function ContactSection({ 
  title = "Fale Connosco", 
  description = "Tem uma ideia ou um projeto em mente? Preencha o formulário e vamos conversar." 
}: ContactSectionProps) {
  const { toast } = useToast();
  const pathname = usePathname();

  // Logic to determine target email based on current page
  const isConstrucoes = pathname === "/construcoes" || pathname.startsWith("/casas-renovadas/");
  const targetEmail = isConstrucoes ? "rabiscoradicalconstrucoes@gmail.com" : "rabiscoradical@gmail.com";

  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(name: FieldName, value: string) {
    const next = { ...values, [name]: value };
    setValues(next);
    // Like before: once the user has tried to submit, errors update as they type.
    if (submitted) setErrors(validate(next));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const subject = `Pedido de Orçamento de ${values.name}`;
    const body = `Boa tarde, o meu nome é ${values.name}.\n\n${values.message}`;
    
    const mailtoLink = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    
    toast({
      title: 'A abrir o seu cliente de email',
      description: 'Por favor, continue a sua mensagem no seu programa de email.',
    });

    setValues(EMPTY_VALUES);
    setErrors({});
    setSubmitted(false);
  }

  const fieldError = (name: FieldName) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="text-sm font-medium text-destructive">
        {errors[name]}
      </p>
    ) : null;

  const fieldProps = (name: FieldName) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  });

  return (
    <section id="contact" className="py-16 md:py-24 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-foreground">
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
              {description}
            </p>
          )}
        </div>
        <div className="max-w-2xl mx-auto bg-card p-6 md:p-8 rounded-lg shadow-xl border-2 border-primary/20">
          <form onSubmit={onSubmit} noValidate className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="contact-name" className={cn(errors.name && 'text-destructive')}>
                  O seu Nome
                </Label>
                <Input
                  placeholder="Ex: Maria Silva"
                  {...fieldProps('name')}
                  onChange={(e) => updateField('name', e.target.value)}
                />
                {fieldError('name')}
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-email" className={cn(errors.email && 'text-destructive')}>
                  O seu Email
                </Label>
                <Input
                  type="email"
                  placeholder="exemplo@email.com"
                  {...fieldProps('email')}
                  onChange={(e) => updateField('email', e.target.value)}
                />
                {fieldError('email')}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-message" className={cn(errors.message && 'text-destructive')}>
                A sua Mensagem
              </Label>
              <Textarea
                placeholder="Descreva o seu projeto ou a sua questão..."
                className="min-h-[150px]"
                {...fieldProps('message')}
                onChange={(e) => updateField('message', e.target.value)}
              />
              {fieldError('message')}
            </div>
            <div className="text-center pt-4">
              <Button type="submit" size="lg">
                Enviar Mensagem
                <Send className="ml-2" />
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
