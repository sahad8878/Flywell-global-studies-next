"use client";
import { Button } from "@/components/ui/button";
import { GraduationCap, Globe, Award, ArrowRight, Sparkles } from "lucide-react";

export const Hero = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative pt-32 pb-20 px-4 md:px-10 lg:px-20 2xl:px-24 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm animate-scale-in">
              <Sparkles className="w-4 h-4" />
              Your Trusted Education Partner Since 2015
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-none bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
              Your Journey to Global Education Starts Here
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground leading-tight">
              Expert guidance for studying abroad. We help you achieve your dream of international education with personalized support every step of the way.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group cursor-pointer text-lg px-8 py-6  from-primary to-primary-glow hover:shadow-lg hover:shadow-primary/50 transition-all duration-300" onClick={scrollToContact}>
                Get Started
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg cursor-pointer px-8 py-6 hover:bg-primary/5 hover:text-primary transition-all duration-300" onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}>
                Our Services
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 mb-3 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <p className="font-bold text-2xl text-primary">500+</p>
                <p className="text-sm text-muted-foreground font-medium">Students Placed</p>
              </div>
              
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 mb-3 group-hover:shadow-lg group-hover:shadow-accent/30 transition-all duration-300">
                  <Globe className="w-8 h-8 text-accent" />
                </div>
                <p className="font-bold text-2xl text-accent">25+</p>
                <p className="text-sm text-muted-foreground font-medium">Countries</p>
              </div>
              
              <div className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 mb-3 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <p className="font-bold text-2xl text-primary">100+</p>
                <p className="text-sm text-muted-foreground font-medium">Partner Universities</p>
              </div>
            </div>
          </div>

          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <GraduationCap className="w-64 h-64 text-primary/40 animate-float" />
              
              {/* Floating decorative elements */}
              <div className="absolute top-10 right-10 w-20 h-20 bg-accent/20 rounded-full blur-xl animate-pulse" />
              <div className="absolute bottom-10 left-10 w-32 h-32 bg-primary/20 rounded-full blur-xl animate-pulse" style={{ animationDelay: "1s" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
