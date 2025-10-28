"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, TrendingUp, DollarSign, Clock } from "lucide-react";

const destinations = [
  {
    country: "China",
    universities: "15+ Partner Universities",
    description: "Asian education hub with world-class infrastructure",
    highlights: ["Affordable education", "Safe & clean", "Excellent education"],
    avgTuition: "SGD 20,000 - 40,000/year",
    studyDuration: "3-4 years (Bachelor's)",
    popularity: "Premium"
  },
  {
    country: "United States",
    universities: "50+ Partner Universities",
    description: "World-class education with cutting-edge research opportunities",
    highlights: ["Top-ranked universities", "Post-study work visa", "Diverse culture"],
    avgTuition: "$20,000 - $50,000/year",
    studyDuration: "4 years (Bachelor's)",
    popularity: "Most Popular"
  },
  {
    country: "United Kingdom",
    universities: "30+ Partner Universities",
    description: "Historic institutions with global recognition",
    highlights: ["Shorter course duration", "Work while studying", "Rich heritage"],
    avgTuition: "£15,000 - £30,000/year",
    studyDuration: "3 years (Bachelor's)",
    popularity: "Trending"
  },
  {
    country: "Canada",
    universities: "25+ Partner Universities",
    description: "High quality education with post-study work opportunities",
    highlights: ["PR opportunities", "Safe environment", "Affordable tuition"],
    avgTuition: "CAD 15,000 - 30,000/year",
    studyDuration: "4 years (Bachelor's)",
    popularity: "Hot"
  },
  {
    country: "Australia",
    universities: "20+ Partner Universities",
    description: "Excellent lifestyle with top-ranked universities",
    highlights: ["Work rights", "Beautiful cities", "Quality education"],
    avgTuition: "AUD 20,000 - 45,000/year",
    studyDuration: "3-4 years (Bachelor's)",
    popularity: "Popular"
  },
  {
    country: "Germany",
    universities: "15+ Partner Universities",
    description: "Affordable education with strong industry connections",
    highlights: ["Low/No tuition fees", "Strong economy", "Job opportunities"],
    avgTuition: "€0 - €20,000/year",
    studyDuration: "3 years (Bachelor's)",
    popularity: "Budget Friendly"
  },
  {
    country: "New Zealand",
    universities: "10+ Partner Universities",
    description: "Safe environment with innovative education system",
    highlights: ["Safe country", "Work opportunities", "Natural beauty"],
    avgTuition: "NZD 22,000 - 32,000/year",
    studyDuration: "3 years (Bachelor's)",
    popularity: "Growing"
  },
  {
    country: "Ireland",
    universities: "12+ Partner Universities",
    description: "Tech hub with friendly immigration policies",
    highlights: ["Tech industry", "English speaking", "Stay-back options"],
    avgTuition: "€9,000 - €25,000/year",
    studyDuration: "3-4 years (Bachelor's)",
    popularity: "Emerging"
  },

  {
    country: "France",
    universities: "10+ Partner Universities",
    description: "Rich culture with excellent public universities",
    highlights: ["Low tuition", "Schengen access", "Cultural experience"],
    avgTuition: "€2,000 - €15,000/year",
    studyDuration: "3 years (Bachelor's)",
    popularity: "Value"
  }
];

export const Destinations = () => {
  return (
    <section id="destinations" className="py-20 px-4  md:px-10 lg:px-20 xl:px-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent font-semibold text-sm mb-4">
            Study Abroad Destinations
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            Popular Study Destinations
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore world-class universities across the globe. Choose from top destinations with excellent education systems
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-2xl hover:shadow-accent/10 transition-all duration-300 hover:-translate-y-2 border-2 hover:border-accent/50 overflow-hidden animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-4 right-4 z-10">
                <Badge className="bg-gradient-to-r from-accent to-orange-500 text-white border-0 shadow-lg">
                  {destination.popularity}
                </Badge>
              </div>
              
              <CardHeader className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2 group-hover:text-accent transition-colors flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      {destination.country}
                    </CardTitle>
                    <p className="text-primary font-semibold text-sm">{destination.universities}</p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">{destination.description}</p>
                
                <div className="space-y-2">
                  {destination.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span className="text-muted-foreground">{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* <div className="pt-4 space-y-2 border-t">
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="w-4 h-4 text-accent" />
                    <span className="font-medium">Avg. Tuition:</span>
                    <span className="text-muted-foreground">{destination.avgTuition}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-accent" />
                    <span className="font-medium">Duration:</span>
                    <span className="text-muted-foreground">{destination.studyDuration}</span>
                  </div>
                </div> */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
