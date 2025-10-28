import { Card, CardContent } from "@/components/ui/card";
import { Shield, Clock, Users2, Award, HeartHandshake, Sparkles } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Trusted by Thousands",
    description: "Over 5000+ students have successfully achieved their study abroad dreams with our guidance and support.",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Award,
    title: "98% Visa Success Rate",
    description: "Our expert visa counselors ensure your application is perfect, leading to one of the highest success rates in the industry.",
    color: "from-green-500 to-green-600"
  },
  {
    icon: Users2,
    title: "Expert Counselors",
    description: "Our team of certified counselors has decades of combined experience in international education.",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: HeartHandshake,
    title: "Personalized Approach",
    description: "Every student is unique. We provide customized guidance tailored to your specific needs and goals.",
    color: "from-pink-500 to-pink-600"
  },
  {
    icon: Clock,
    title: "End-to-End Support",
    description: "From initial counseling to post-arrival assistance, we're with you throughout your entire journey.",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: Sparkles,
    title: "Scholarship Expertise",
    description: "We've helped students secure over 500+ scholarships worth millions in funding.",
    color: "from-cyan-500 to-cyan-600"
  }
];

export const WhyChooseUs = () => {
  return (
    <section className="py-20 px-4 md:px-10 lg:px-20 xl:px-24 bg-gradient-to-br from-background via-primary/5 to-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm mb-4">
            Why Flywell?
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Why Students Choose Us
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your success is our mission. Here's what makes Flywell Global Studies the preferred choice
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-6 space-y-4">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${reason.color} group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                  <reason.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
