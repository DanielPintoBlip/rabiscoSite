import Image from "next/image";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="mb-4 md:mb-0">
            <Link href="/" className="flex items-center">
              <img
                src="/logo.png"
                alt="Radical Renovations Logo"
                width={90}
                height={20}
              />
            </Link>
          </div>
          <div className="text-center md:text-right text-foreground/90 font-medium space-y-2 text-base md:text-lg">
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-x-8 sm:gap-x-12 gap-y-4 sm:gap-y-2">
              <a
                href="mailto:rabiscoradical@gmail.com"
                className="flex items-center gap-2 md:gap-3 hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5 md:w-6 md:h-6" />
                <span>rabiscoradical@gmail.com</span>
              </a>
              <a
                href="tel:910953444"
                className="flex items-center gap-2 md:gap-3 hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5 md:w-6 md:h-6" />
                <span>910 953 444</span>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>
            Site desenvolvido por{" "}
            <a
              href="https://dpwebdev.pt/pt"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              DPWebDev
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
