"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { usePathname } from "next/navigation";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isConstrucoes = pathname === "/construcoes";
  const isDetailPage = pathname.startsWith("/casas-renovadas/");

  const navItems = isDetailPage
    ? [
        { name: "Casas Renovadas", href: "/construcoes", highlight: true },
      ]
    : isConstrucoes
    ? [
        { name: "Início", href: "/" },
        { name: "Projetos", href: "#gallery" },
      ]
    : [
        { name: "Sobre Nós", href: "#about" },
        { name: "Serviços", href: "#services" },
        { name: "Portfólio", href: "#portfolio" },
        { name: "Clientes", href: "#clients" },
        { name: "Casas Renovadas", href: "/construcoes", highlight: true },
      ];

  const buttonText = isDetailPage 
    ? "Marcar Visita" 
    : isConstrucoes 
    ? "Fale connosco" 
    : "Pedir Orçamento";

  const NavLinks = ({ isMobile = false }: { isMobile?: boolean }) =>
    navItems.map((item) => (
      <Link
        key={item.name}
        href={item.href}
        onClick={() => setIsMobileMenuOpen(false)}
        className={cn(
          "font-medium transition-all duration-200",
          pathname === item.href
            ? "text-primary"
            : "text-foreground/80 hover:text-primary",
          item.highlight && !isMobile && "border-2 border-primary/50 hover:border-primary rounded-full px-4 py-1.5 ml-2",
          item.highlight && isMobile && "text-primary font-bold border-l-4 border-primary pl-3",
          isMobile && "block py-2 text-lg"
        )}
      >
        {item.name}
      </Link>
    ));

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 shadow-md backdrop-blur-sm"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Radical Renovations Logo"
              width={90}
              height={20}
            />
          </Link>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center space-x-6">
              <NavLinks />
            </nav>
            <Button
              asChild
              className="hidden md:flex bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link href="#contact">
                {buttonText}
              </Link>
            </Button>
            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent>
                  <div className="p-4 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-8">
                      <Link
                        href="/"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center"
                      >
                        <img
                          src="/logo.png"
                          alt="Radical Renovations Logo"
                          width={90}
                          height={20}
                        />
                      </Link>
                      <SheetTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <X className="h-6 w-6" />
                        </Button>
                      </SheetTrigger>
                    </div>
                    <nav className="flex flex-col space-y-4">
                      <NavLinks isMobile />
                    </nav>
                    <div className="mt-auto pt-6 border-t">
                      <Button
                        asChild
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        <Link
                          href="#contact"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {buttonText}
                        </Link>
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;