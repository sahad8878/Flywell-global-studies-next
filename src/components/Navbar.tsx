"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b">
      <div className="container mx-auto px-4 2xl:px-20">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <img src="/assets/flywell-logo.png" alt="Flywell Global Studies" className="h-14 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection("home")} className="text-foreground hover:text-primary cursor-pointer transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection("services")} className="text-foreground hover:text-primary cursor-pointer transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection("destinations")} className="text-foreground hover:text-primary cursor-pointer transition-colors">
              Destinations
            </button>
            <button onClick={() => scrollToSection("testimonials")} className="text-foreground hover:text-primary cursor-pointer transition-colors">
              Testimonials
            </button>
            <Button onClick={() => scrollToSection("contact")} className="cursor-pointer">Contact Us</Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button onClick={() => scrollToSection("home")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection("services")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection("destinations")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">
              Destinations
            </button>
            <button onClick={() => scrollToSection("testimonials")} className="block w-full text-left py-2 text-foreground hover:text-primary transition-colors">
              Testimonials
            </button>
            <Button onClick={() => scrollToSection("contact")} className="w-full">Contact Us</Button>
          </div>
        )}
      </div>
    </nav>
  );
};
