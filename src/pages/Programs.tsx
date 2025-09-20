import Layout from "@/components/Layout";
import { GraduationCap, Utensils, Waves, Gift, Users, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Programs = () => {
  const programs = [
    {
      icon: GraduationCap,
      title: "Education Support",
      description: "Comprehensive educational assistance including scholarships, school supplies, infrastructure development, and teacher training programs.",
      impact: "15,000+ students supported",
      features: ["Scholarship Programs", "School Infrastructure", "Teacher Training", "Digital Learning Resources", "Adult Literacy Programs"],
      color: "primary",
      link: "/education",
      status: "Active"
    },
    {
      icon: Utensils,
      title: "Food Relief Program",
      description: "Fighting hunger through meal programs, food distribution, nutrition education, and sustainable agriculture initiatives.",
      impact: "500,000+ meals provided",
      features: ["Emergency Food Distribution", "School Meal Programs", "Nutrition Education", "Community Gardens", "Food Security Training"],
      color: "secondary",
      link: "/food",
      status: "Active"
    },
    {
      icon: Waves,
      title: "Disaster Relief",
      description: "Rapid emergency response and long-term recovery support for communities affected by natural disasters and emergencies.",
      impact: "25+ disaster responses",
      features: ["Emergency Response", "Temporary Shelter", "Medical Aid", "Recovery Support", "Resilience Building"],
      color: "accent",
      link: "/disaster",
      status: "Active"
    },
    {
      icon: Gift,
      title: "Marriage Support",
      description: "Financial assistance and comprehensive support for families organizing marriages, including counseling and community integration.",
      impact: "1,200+ families helped",
      features: ["Financial Assistance", "Wedding Planning Support", "Family Counseling", "Community Integration", "Cultural Preservation"],
      color: "primary",
      link: "/marriage",
      status: "Active"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-20">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Users className="h-8 w-8" />
                <span className="text-lg font-semibold">Our Programs</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">Comprehensive Support Programs</h1>
              <p className="text-xl text-primary-lighter leading-relaxed">
                We address the most pressing needs in communities through targeted programs that create 
                lasting positive change and build resilience for the future.
              </p>
            </div>
          </div>
        </section>

        {/* Programs Overview */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Four Core Programs</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Each program is designed to address specific community needs while building long-term capacity and sustainability.
              </p>
            </div>

            <div className="space-y-12">
              {programs.map((program, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-soft transition-all duration-300">
                  <div className="grid lg:grid-cols-3 gap-0">
                    <div className={`
                      p-8 text-white flex flex-col justify-center
                      ${program.color === 'primary' ? 'bg-gradient-hero' : 
                        program.color === 'secondary' ? 'bg-gradient-hope' : 
                        'bg-gradient-warm'}
                    `}>
                      <div className="flex items-center gap-3 mb-4">
                        <program.icon className="h-12 w-12" />
                        <Badge variant="secondary" className="bg-white/20 text-white border-0">
                          {program.status}
                        </Badge>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{program.title}</h3>
                      <p className="text-sm font-semibold opacity-90">{program.impact}</p>
                    </div>
                    
                    <div className="lg:col-span-2 p-8">
                      <div className="space-y-6">
                        <p className="text-muted-foreground text-lg leading-relaxed">
                          {program.description}
                        </p>
                        
                        <div>
                          <h4 className="font-semibold text-foreground mb-3">Key Features:</h4>
                          <div className="grid md:grid-cols-2 gap-2">
                            {program.features.map((feature, idx) => (
                              <div key={idx} className="flex items-center gap-2">
                                <CheckCircle className={`
                                  h-4 w-4 
                                  ${program.color === 'primary' ? 'text-primary' : 
                                    program.color === 'secondary' ? 'text-secondary' : 
                                    'text-accent'}
                                `} />
                                <span className="text-sm text-muted-foreground">{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                          <Button asChild className={`
                            ${program.color === 'primary' ? 'bg-gradient-hero' : 
                              program.color === 'secondary' ? 'bg-gradient-hope' : 
                              'bg-gradient-warm'}
                          `}>
                            <a href={program.link}>
                              Learn More
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </a>
                          </Button>
                          <Button variant="outline">
                            Support This Program
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Program Impact Stats */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Combined Program Impact</h2>
              <p className="text-xl text-muted-foreground">The collective result of our comprehensive approach to community support</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">50,000+</div>
                <div className="text-muted-foreground">Lives Directly Impacted</div>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hope rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-secondary mb-2">200,000+</div>
                <div className="text-muted-foreground">Community Members Reached</div>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-warm rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-accent mb-2">120+</div>
                <div className="text-muted-foreground">Communities Served</div>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">95%</div>
                <div className="text-muted-foreground">Program Success Rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* Get Involved */}
        <section className="py-20">
          <div className="container px-6">
            <div className="bg-gradient-hope rounded-2xl p-12 text-center text-white">
              <h2 className="text-4xl font-bold mb-6">Support Our Programs</h2>
              <p className="text-xl text-secondary-lighter mb-8 max-w-2xl mx-auto">
                Your support helps us expand our reach and deepen our impact. Every contribution makes a real difference in someone's life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-secondary hover:bg-gray-100">
                  Make a Donation
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Become a Volunteer
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Partner With Us
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Programs;