import { GraduationCap, Utensils, Waves, Gift, Users, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const programs = [
  {
    icon: GraduationCap,
    title: "Education Support",
    description: "Providing quality education, scholarships, and learning resources to underprivileged children and students.",
    impact: "15,000+ students supported",
    color: "primary",
    link: "#education"
  },
  {
    icon: Utensils,
    title: "Food Relief",
    description: "Fighting hunger through meal programs, food distribution, and nutrition education for families in need.",
    impact: "500,000+ meals provided",
    color: "secondary",
    link: "#food"
  },
  {
    icon: Waves,
    title: "Disaster Relief",
    description: "Rapid response and recovery support for communities affected by natural disasters and emergencies.",
    impact: "25+ disaster responses",
    color: "accent",
    link: "#disaster"
  },
  {
    icon: Gift,
    title: "Marriage Support",
    description: "Financial assistance and resources for families organizing marriages for their daughters.",
    impact: "1,200+ families helped",
    color: "primary",
    link: "#marriage"
  }
];

const ProgramCards = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Users className="h-6 w-6 text-primary" />
            <span className="text-sm font-semibold text-primary">OUR PROGRAMS</span>
          </div>
          <h2 className="text-4xl font-bold text-foreground mb-4">
            How We Make a Difference
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive programs address the most pressing needs in our communities, 
            creating lasting positive change for thousands of families.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <Card 
              key={program.title} 
              className="group hover:shadow-soft transition-all duration-300 hover:-translate-y-1 border-0 bg-card"
            >
              <CardHeader className="space-y-4">
                <div className={`
                  w-16 h-16 rounded-xl flex items-center justify-center
                  ${program.color === 'primary' ? 'bg-gradient-hero' : 
                    program.color === 'secondary' ? 'bg-gradient-hope' : 
                    'bg-gradient-warm'}
                `}>
                  <program.icon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {program.title}
                  </CardTitle>
                  <div className={`
                    text-sm font-medium mt-2
                    ${program.color === 'primary' ? 'text-primary' : 
                      program.color === 'secondary' ? 'text-secondary' : 
                      'text-accent'}
                  `}>
                    {program.impact}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {program.description}
                </CardDescription>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="group/btn hover:bg-primary-lighter hover:text-primary p-0 h-auto font-medium"
                  asChild
                >
                  <a href={program.link} className="flex items-center gap-2">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button size="lg" className="bg-gradient-hero shadow-soft">
            View All Programs
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProgramCards;