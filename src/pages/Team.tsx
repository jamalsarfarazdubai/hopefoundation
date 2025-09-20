import Layout from "@/components/Layout";
import { Mail, Linkedin, Twitter, Users, Award, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Team = () => {
  const teamMembers = [
    {
      name: "Dr. Sarah Johnson",
      role: "Executive Director",
      bio: "With over 20 years of experience in humanitarian work, Dr. Johnson leads our strategic vision and program development.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      social: { email: "sarah@hopefoundation.org", linkedin: "#", twitter: "#" }
    },
    {
      name: "Michael Chen",
      role: "Program Director",
      bio: "Michael oversees all our field programs and ensures effective implementation of our community support initiatives.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
      social: { email: "michael@hopefoundation.org", linkedin: "#", twitter: "#" }
    },
    {
      name: "Dr. Priya Patel",
      role: "Education Program Lead",
      bio: "A former educator with a PhD in International Development, Dr. Patel designs and implements our education support programs.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      social: { email: "priya@hopefoundation.org", linkedin: "#", twitter: "#" }
    },
    {
      name: "James Rodriguez",
      role: "Emergency Response Coordinator",
      bio: "James leads our disaster relief efforts with expertise in emergency management and community resilience building.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
      social: { email: "james@hopefoundation.org", linkedin: "#", twitter: "#" }
    },
    {
      name: "Lisa Thompson",
      role: "Community Outreach Manager",
      bio: "Lisa builds relationships with local communities and coordinates our volunteer programs across different regions.",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face",
      social: { email: "lisa@hopefoundation.org", linkedin: "#", twitter: "#" }
    },
    {
      name: "David Kim",
      role: "Operations & Finance Director",
      bio: "David ensures operational efficiency and financial transparency, managing our resources to maximize program impact.",
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop&crop=face",
      social: { email: "david@hopefoundation.org", linkedin: "#", twitter: "#" }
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
                <span className="text-lg font-semibold">Meet Our Team</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">Dedicated Leaders Making a Difference</h1>
              <p className="text-xl text-primary-lighter leading-relaxed">
                Our experienced team brings together diverse expertise in humanitarian work, 
                education, emergency response, and community development to create lasting change.
              </p>
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Leadership Team</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Meet the dedicated professionals who guide our mission and ensure every program delivers maximum impact.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-soft transition-all duration-300 group">
                  <div className="relative">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-xl text-foreground">{member.name}</CardTitle>
                    <CardDescription className="text-primary font-semibold">{member.role}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">{member.bio}</p>
                    <div className="flex gap-2">
                      <Button size="icon" variant="ghost" className="hover:bg-primary-lighter hover:text-primary">
                        <Mail className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="hover:bg-primary-lighter hover:text-primary">
                        <Linkedin className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="hover:bg-primary-lighter hover:text-primary">
                        <Twitter className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Stats */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Team by the Numbers</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">25</div>
                <div className="text-muted-foreground">Full-time Staff</div>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hope rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-secondary mb-2">2,500+</div>
                <div className="text-muted-foreground">Active Volunteers</div>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-warm rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-accent mb-2">15+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-primary mb-2">120+</div>
                <div className="text-muted-foreground">Partner Organizations</div>
              </div>
            </div>
          </div>
        </section>

        {/* Join Our Team */}
        <section className="py-20">
          <div className="container px-6">
            <div className="bg-gradient-hope rounded-2xl p-12 text-center text-white">
              <h2 className="text-4xl font-bold mb-6">Join Our Team</h2>
              <p className="text-xl text-secondary-lighter mb-8 max-w-2xl mx-auto">
                We're always looking for passionate individuals who share our commitment to making a positive difference in the world.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-secondary hover:bg-gray-100">
                  View Open Positions
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Volunteer With Us
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Team;