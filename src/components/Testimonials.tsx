"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Priya Sharma",
    university: "Beijing Normal University, China",
    course: "Master's in Computer Science",
    text: "Flywell Global Studies made my dream of studying in China a reality. Their support throughout the application and visa process was exceptional. The counselors were always available to answer my questions.",
    rating: 5,
    initials: "PS"
  },
  {
    name: "Rahul Verma",
    university: "University of Manchester, UK",
    course: "MBA",
    text: "The counseling team helped me find the perfect course that aligned with my career goals. I'm now studying at one of the UK's top universities! The SOP writing assistance was invaluable.",
    rating: 5,
    initials: "RV"
  },
  {
    name: "Anjali Patel",
    university: "University of Melbourne, Australia",
    course: "Bachelor's in Engineering",
    text: "From selecting the right university to securing my student visa, Flywell was with me every step of the way. Highly recommended! They even helped me find accommodation.",
    rating: 5,
    initials: "AP"
  },
  {
    name: "Arjun Singh",
    university: "Stanford University, USA",
    course: "MS in Data Science",
    text: "I received a full scholarship with Flywell's guidance. Their expertise in finding scholarship opportunities is unmatched. They truly care about your success and future.",
    rating: 5,
    initials: "AS"
  },
  {
    name: "Sneha Kapoor",
    university: "Technical University of Munich, Germany",
    course: "Master's in Mechanical Engineering",
    text: "The team at Flywell helped me navigate the complex German application process with ease. Their knowledge of different education systems is impressive. I'm grateful for their support.",
    rating: 5,
    initials: "SK"
  },
  {
    name: "Vikram Malhotra",
    university: "University of Auckland, New Zealand",
    course: "Bachelor's in Business",
    text: "Professional, knowledgeable, and always responsive. Flywell made my study abroad journey smooth and stress-free. The pre-departure orientation was particularly helpful.",
    rating: 5,
    initials: "VM"
  }
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 px-4 md:px-10 lg:px-20 xl:px-24 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm mb-4">
            Student Reviews
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Success Stories
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from students who achieved their dreams with Flywell Global Studies
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/50 animate-fade-in-up relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote className="w-16 h-16 text-primary" />
              </div>
              
              <CardContent className="pt-6 space-y-4">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                <p className="text-muted-foreground leading-relaxed italic relative z-10">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center gap-4 pt-4 border-t">
                  <Avatar className="w-12 h-12 ring-2 ring-primary/20">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-primary-glow text-white font-semibold">
                      {testimonial.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-primary font-medium">{testimonial.course}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.university}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
