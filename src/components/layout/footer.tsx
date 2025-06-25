import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-secondary py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <Link href="/" className="flex items-center">
              <Image src="/logo.png" alt="Radical Renovations Logo" width={90} height={20} />
            </Link>
          </div>
          <div className="text-center md:text-right text-muted-foreground text-sm">
            <p>&copy; {new Date().getFullYear()} Radical Renovations. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
