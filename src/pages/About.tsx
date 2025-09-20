import Layout from "@/components/Layout";
import { Heart, Users, Target, Award, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-20">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6">About Hope Foundation</h1>
              <p className="text-xl text-primary-lighter leading-relaxed">
                Since 2010, we've been dedicated to empowering communities through comprehensive 
                support programs that address education, disaster relief, food security, and family needs.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="container px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="space-y-8">
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Target className="h-6 w-6 text-primary" />
                      <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
                    </div>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      To create lasting positive change in communities by providing comprehensive support 
                      through education, disaster relief, food assistance, and family empowerment programs 
                      that build resilience and hope.
                    </p>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Heart className="h-6 w-6 text-secondary" />
                      <h2 className="text-3xl font-bold text-foreground">Our Vision</h2>
                    </div>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      A world where every individual has access to education, basic necessities, and 
                      opportunities to thrive, regardless of their circumstances or background.
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-primary-lighter p-8 rounded-2xl">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary mb-2">50,000+</div>
                      <div className="text-sm text-muted-foreground">Lives Impacted</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-secondary mb-2">120+</div>
                      <div className="text-sm text-muted-foreground">Communities Served</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-accent mb-2">2,500+</div>
                      <div className="text-sm text-muted-foreground">Volunteers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-4xl font-bold text-primary mb-2">15</div>
                      <div className="text-sm text-muted-foreground">Years of Service</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                These principles guide every decision we make and every program we implement.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Compassion",
                  description: "We approach every situation with empathy and understanding, treating each person with dignity and respect."
                },
                {
                  icon: Users,
                  title: "Community",
                  description: "We believe in the power of community-driven solutions and work alongside local leaders and volunteers."
                },
                {
                  icon: Target,
                  title: "Impact",
                  description: "We focus on creating measurable, sustainable change that addresses root causes, not just symptoms."
                },
                {
                  icon: Award,
                  title: "Transparency",
                  description: "We maintain the highest standards of accountability and openly share our progress and financials."
                }
              ].map((value, index) => (
                <Card key={index} className="text-center hover:shadow-soft transition-all duration-300">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-gradient-hero rounded-xl flex items-center justify-center mb-4">
                      <value.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="leading-relaxed">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20">
          <div className="container px-6">
            <div className="bg-gradient-hope rounded-2xl p-12 text-center text-white">
              <h2 className="text-4xl font-bold mb-6">Join Our Mission</h2>
              <p className="text-xl text-secondary-lighter mb-8 max-w-2xl mx-auto">
                Whether through volunteering, donations, or spreading awareness, 
                you can be part of the positive change in communities worldwide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-secondary hover:bg-gray-100">
                  Become a Volunteer
                  <Users className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Make a Donation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;