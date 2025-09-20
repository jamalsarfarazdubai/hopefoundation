import Layout from "@/components/Layout";
import { Utensils, Heart, Users, Truck, ArrowRight, CheckCircle, Apple } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Food = () => {
  const programs = [
    {
      title: "Emergency Food Distribution",
      description: "Rapid response food aid for families facing immediate hunger due to natural disasters or economic hardship.",
      impact: "25,000+ families served monthly",
      icon: Truck
    },
    {
      title: "School Meal Programs",
      description: "Nutritious meals for school children to improve attendance, concentration, and overall health.",
      impact: "40,000+ children fed daily",
      icon: Apple
    },
    {
      title: "Community Gardens",
      description: "Teaching communities to grow their own food through sustainable agriculture and gardening programs.",
      impact: "200+ gardens established",
      icon: Users
    },
    {
      title: "Nutrition Education",
      description: "Programs that teach families about proper nutrition, food preparation, and healthy eating habits.",
      impact: "15,000+ families educated",
      icon: Heart
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-hope text-white py-20">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Utensils className="h-8 w-8" />
                <span className="text-lg font-semibold">Food Relief Program</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">Fighting Hunger, Nourishing Hope</h1>
              <p className="text-xl text-secondary-lighter leading-relaxed mb-8">
                No one should go hungry. Our comprehensive food relief program provides emergency food aid, 
                school meals, nutrition education, and sustainable agriculture training to ensure food security 
                for vulnerable communities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-secondary hover:bg-gray-100">
                  Donate Food
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Volunteer at Kitchen
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="py-20">
          <div className="container px-6">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">500,000+</div>
                <div className="text-muted-foreground">Meals Provided</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">25,000+</div>
                <div className="text-muted-foreground">Families Fed Monthly</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">200+</div>
                <div className="text-muted-foreground">Community Gardens</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">365</div>
                <div className="text-muted-foreground">Days Per Year</div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Programs */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Food Relief Programs</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive approach to addressing hunger through immediate relief and long-term solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {programs.map((program, index) => (
                <Card key={index} className="hover:shadow-soft transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-hope rounded-lg flex items-center justify-center">
                        <program.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{program.title}</CardTitle>
                        <div className="text-sm font-medium text-secondary">{program.impact}</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {program.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How We Work */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">How Our Food Program Works</h2>
              <p className="text-xl text-muted-foreground">From collection to distribution, ensuring food reaches those who need it most</p>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hope rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Collection</h3>
                <p className="text-muted-foreground">
                  We collect donations from food banks, grocery stores, restaurants, and individual donors.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hope rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Preparation</h3>
                <p className="text-muted-foreground">
                  Our volunteers sort, prepare, and package food items in our community kitchens.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hope rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Distribution</h3>
                <p className="text-muted-foreground">
                  Food is distributed through mobile units, community centers, and partner organizations.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hope rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">4</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Follow-up</h3>
                <p className="text-muted-foreground">
                  We provide nutrition education and connect families with long-term support resources.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Stories of Hope</h2>
              <p className="text-xl text-muted-foreground">Real families, real impact</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">The Johnson Family</CardTitle>
                  <CardDescription className="text-center">From crisis to stability</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "After my husband lost his job, we didn't know how we'd feed our children. 
                    The food program kept us going until we got back on our feet."
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">Maple Elementary</CardTitle>
                  <CardDescription className="text-center">School meal success</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "Since the meal program started, student attendance has increased by 30% 
                    and test scores have improved significantly."
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">Community Garden Project</CardTitle>
                  <CardDescription className="text-center">Growing self-sufficiency</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "Our community garden now provides fresh vegetables for 50 families 
                    and has brought our neighborhood together."
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Ways to Help */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Ways to Support Our Food Program</h2>
              <p className="text-xl text-muted-foreground">Every contribution helps feed a family in need</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Utensils className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Donate Food</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Contribute non-perishable food items or sponsor meal preparation
                  </p>
                  <Button className="w-full bg-gradient-hope">
                    Donate Food
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-warm rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Volunteer</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Help in our kitchens, with food distribution, or garden maintenance
                  </p>
                  <Button className="w-full bg-gradient-warm">
                    Join Volunteers
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Sponsor a Program</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Fund a school meal program or community garden project
                  </p>
                  <Button className="w-full bg-gradient-hero">
                    Sponsor Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-hope text-white">
          <div className="container px-6">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-6">Help Us End Hunger</h2>
              <p className="text-xl text-secondary-lighter mb-8 max-w-2xl mx-auto">
                Together, we can ensure no one in our community goes to bed hungry. 
                Your support provides immediate relief and builds long-term food security.
              </p>
              <Button size="lg" className="bg-white text-secondary hover:bg-gray-100">
                Support Food Relief Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Food;