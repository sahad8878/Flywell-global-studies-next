"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, UserCheck, Plane, BookOpen, CreditCard, Home, Languages, HeadphonesIcon, CheckCircle } from "lucide-react";

const services = [
  {
    icon: UserCheck,
    title: "Career Counseling",
    description: "Personalized guidance to help you choose the right course and university based on your goals and interests.",
    features: ["One-on-one sessions", "Aptitude tests", "Career path planning"]
  },
  {
    icon: BookOpen,
    title: "University Selection",
    description: "Access to 100+ partner universities worldwide. We help you find the perfect match for your academic journey.",
    features: ["University rankings", "Course comparison", "Scholarship opportunities"]
  },
  {
    icon: FileText,
    title: "Application Assistance",
    description: "Complete support with applications, documentation, and submissions to ensure success.",
    features: ["SOP writing", "Document preparation", "Application tracking"]
  },
  {
    icon: Plane,
    title: "Visa Support",
    description: "Expert visa guidance and interview preparation to maximize your approval chances.",
    features: ["Document checklist", "Mock interviews", "Application filing"]
  },
  {
    icon: CreditCard,
    title: "Financial Aid",
    description: "Assistance with scholarships, education loans, and financial planning for your studies.",
    features: ["Scholarship search", "Loan guidance", "Budget planning"]
  },
  {
    icon: Home,
    title: "Pre-Departure Support",
    description: "Accommodation assistance, travel arrangements, and orientation for a smooth transition.",
    features: ["Housing search", "Travel booking", "Orientation sessions"]
  },
  {
    icon: Languages,
    title: "Language Training",
    description: "IELTS, TOEFL, PTE, and other language test preparation with expert trainers.",
    features: ["Expert faculty", "Mock tests", "Study materials"]
  },
  {
    icon: HeadphonesIcon,
    title: "Post-Arrival Support",
    description: "Continuous support even after you reach your destination for a hassle-free experience.",
    features: ["24/7 helpline", "Local guidance", "Emergency assistance"]
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-20 px-4 md:px-10 lg:px-20 xl:px-24 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm mb-4">
            What We Offer
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Comprehensive Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            End-to-end support for your international education journey, from counseling to post-arrival assistance
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-primary/30">
                  <service.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                <div className="space-y-2 pt-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
