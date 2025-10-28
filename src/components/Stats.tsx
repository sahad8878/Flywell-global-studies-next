import { TrendingUp, Users, Globe2, Award, Building2, Target } from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "5000+",
    label: "Happy Students",
    color: "from-blue-500 to-blue-600"
  },
  {
    icon: Globe2,
    number: "25+",
    label: "Countries",
    color: "from-purple-500 to-purple-600"
  },
  {
    icon: Building2,
    number: "100+",
    label: "Partner Universities",
    color: "from-pink-500 to-pink-600"
  },
  {
    icon: Award,
    number: "98%",
    label: "Visa Success Rate",
    color: "from-green-500 to-green-600"
  },
  {
    icon: Target,
    number: "500+",
    label: "Scholarships Secured",
    color: "from-orange-500 to-orange-600"
  },
  {
    icon: TrendingUp,
    number: "10+",
    label: "Years Experience",
    color: "from-cyan-500 to-cyan-600"
  }
];

export const Stats = () => {
  return (
    <section className="py-20 px-4 md:px-10 lg:px-20 xl:px-24 bg-gradient-to-br from-primary via-primary-glow to-accent relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-10" />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Trusted by thousands of students worldwide for their international education journey
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group text-center p-6 rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in-up border border-white/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} mb-4 group-hover:rotate-12 transition-transform duration-300 shadow-lg`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:scale-110 transition-transform">
                {stat.number}
              </div>
              <div className="text-sm md:text-base text-white/90 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
