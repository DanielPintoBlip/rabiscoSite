"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();
  
  // Logic to determine contact info based on current page
  const isConstrucoes = pathname === "/construcoes" || pathname.startsWith("/casas-renovadas/");
  
  const email = isConstrucoes ? "rabiscoradicalconstrucoes@gmail.com" : "rabiscoradical@gmail.com";
  const phone = isConstrucoes ? "914 864 671" : "910 953 444";
  const phoneLink = isConstrucoes ? "914864671" : "910953444";

  return (
    <footer className="bg-secondary py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="mb-4 md:mb-0">
            <Link href="/" className="flex items-center">
              <img
                src="/logo.png"
                alt="Rabisco Radical"
                loading="lazy"
                width={90}
                height={20}
              />
            </Link>
          </div>
          <div className="text-center md:text-right text-foreground/90 font-medium space-y-2 text-base md:text-lg">
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-x-8 sm:gap-x-12 gap-y-4 sm:gap-y-2">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 md:gap-3 hover:text-primary transition-colors"
              >
                <Mail className="w-5 h-5 md:w-6 md:h-6" />
                <span>{email}</span>
              </a>
              <a
                href={`tel:${phoneLink}`}
                className="flex items-center gap-2 md:gap-3 hover:text-primary transition-colors"
              >
                <Phone className="w-5 h-5 md:w-6 md:h-6" />
                <span>{phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
