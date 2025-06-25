import Image from 'next/image';
import { Facebook, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-secondary border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="#home" className="flex items-center">
            <Image src="/logo.png" alt="Radical Renovations Logo" width={144} height={32} />
          </Link>
          <div className="flex items-center space-x-4">
            <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary transition-colors"><Facebook className="w-6 h-6" /></Link>
            <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="w-6 h-6" /></Link>
            <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="w-6 h-6" /></Link>
          </div>
        </div>
        <div className="text-center text-muted-foreground text-sm mt-8 pt-8 border-t">
          © {new Date().getFullYear()} Radical Renovations. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
