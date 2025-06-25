import Image from 'next/image';
import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="mb-4 md:mb-0">
            <Link href="/" className="flex items-center">
              <Image src="/logo.png" alt="Radical Renovations Logo" width={90} height={20} />
            </Link>
          </div>
          <div className="text-center md:text-right text-muted-foreground text-sm space-y-2">
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-x-6 gap-y-2">
               <a href="mailto:rabiscoradical@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                <span>rabiscoradical@gmail.com</span>
              </a>
              <a href="tel:910953444" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span>910 953 444</span>
              </a>
            </div>
            <p className="pt-2">&copy; {new Date().getFullYear()} Radical Renovations. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
