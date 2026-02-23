import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Courses", href: "#courses" },
  { label: "Results", href: "#results" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-card/95 backdrop-blur-md shadow-md" : "bg-transparent"
        }`}
    >
      <div className="container-narrow mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 md:h-20">
        <a href="#home" className="flex items-center gap-2">

          <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
            <img
              src="/logo.png"    
              alt="BNW Classes Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="hidden sm:block">
            <span className={`font-heading font-bold text-sm leading-tight block ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
              BNW Classes
            </span>
            <span className={`text-xs leading-tight ${scrolled ? "text-muted-foreground" : "text-primary-foreground/70"}`}>
              Palam
            </span>
          </div>

        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-secondary ${scrolled ? "text-foreground" : "text-primary-foreground"
                }`}
            >
              {link.label}
            </a>
          ))}
          <Button variant="hero" size="sm" asChild>
            <a href="#ContactSection">Enroll Now</a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-card border-t border-border shadow-lg">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-sm font-medium text-foreground hover:text-secondary py-2"
              >
                {link.label}
              </a>
            ))}
            {/* <Button variant="hero" size="sm" className="w-full" asChild>
              <a href="#contact">Enroll Now</a>
            </Button> */}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
