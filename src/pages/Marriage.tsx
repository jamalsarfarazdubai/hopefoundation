import Layout from "@/components/Layout";
import { Gift, Heart, Users, Home, ArrowRight, CheckCircle, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Marriage = () => {
  const supportServices = [
    {
      title: "Financial Assistance",
      description: "Direct financial support to help families organize dignified weddings without overwhelming debt.",
      icon: Gift,
      details: ["Wedding ceremony costs", "Reception expenses", "Traditional attire", "Photography and documentation"]
    },
    {
      title: "Wedding Planning Support",
      description: "Professional guidance and coordination to ensure memorable and culturally appropriate celebrations.",
      icon: Heart,
      details: ["Venue booking assistance", "Vendor coordination", "Cultural ceremony planning", "Budget management"]
    },
    {
      title: "Family Counseling",
      description: "Pre-marital counseling and family support services to strengthen relationships and marriages.",
      icon: Users,
      details: ["Pre-marital counseling", "Family mediation", "Relationship guidance", "Conflict resolution"]
    },
    {
      title: "Community Integration",
      description: "Helping new couples establish themselves within their communities and access ongoing support.",
      icon: Home,
      details: ["Housing assistance", "Community connections", "Ongoing mentorship", "Social integration programs"]
    }
  ];

  const eligibilityCriteria = [
    "Family income below regional poverty line",
    "No other immediate family support available",
    "Daughter/son of marriageable age according to local customs",
    "Commitment to participate in counseling programs",
    "Proof of community standing and need assessment"
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-20">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Gift className="h-8 w-8" />
                <span className="text-lg font-semibold">Marriage Support Program</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">Celebrating Love, Supporting Families</h1>
              <p className="text-xl text-primary-lighter leading-relaxed mb-8">
                Every family deserves to celebrate their children's marriages with dignity and joy. 
                Our marriage support program provides financial assistance, planning support, and 
                counseling services to ensure beautiful celebrations without financial burden.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent-light">
                  Apply for Support
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Sponsor a Wedding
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
                <div className="text-4xl font-bold text-primary mb-2">1,200+</div>
                <div className="text-muted-foreground">Families Supported</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">$2.5M</div>
                <div className="text-muted-foreground">Financial Assistance Provided</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">95%</div>
                <div className="text-muted-foreground">Family Satisfaction Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Wedding Planners Trained</div>
              </div>
            </div>
          </div>
        </section>

        {/* Support Services */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Marriage Support Services</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive support from financial assistance to post-wedding family integration.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {supportServices.map((service, index) => (
                <Card key={index} className="hover:shadow-soft transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                        <service.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Includes:</h4>
                      <ul className="space-y-1">
                        {service.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-primary" />
                            <span className="text-sm text-muted-foreground">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">How Our Program Works</h2>
              <p className="text-xl text-muted-foreground">Simple steps to access marriage support services</p>
            </div>

            <div className="grid lg:grid-cols-5 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Application</h3>
                <p className="text-muted-foreground text-sm">
                  Submit application with required documents and family details.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Assessment</h3>
                <p className="text-muted-foreground text-sm">
                  Our team evaluates financial need and eligibility criteria.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Planning</h3>
                <p className="text-muted-foreground text-sm">
                  Work with our coordinators to plan the celebration.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">4</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Support</h3>
                <p className="text-muted-foreground text-sm">
                  Receive financial assistance and planning guidance.
                </p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">5</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Follow-up</h3>
                <p className="text-muted-foreground text-sm">
                  Ongoing support for family integration and counseling.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Eligibility */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-6">Eligibility Criteria</h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Our program is designed to help families who need support the most. 
                  Here are the main criteria for accessing our marriage support services:
                </p>
                <div className="space-y-4">
                  {eligibilityCriteria.map((criterion, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
                      <span className="text-muted-foreground">{criterion}</span>
                    </div>
                  ))}
                </div>
                <Button className="mt-8 bg-gradient-hero">
                  Check Your Eligibility
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="relative">
                <div className="bg-primary-lighter p-8 rounded-2xl">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Average Support Package</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span>Ceremony & Reception</span>
                      <span className="font-semibold">$3,500</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span>Traditional Attire</span>
                      <span className="font-semibold">$800</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span>Photography & Video</span>
                      <span className="font-semibold">$600</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span>Counseling Services</span>
                      <span className="font-semibold">$300</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 text-lg font-bold">
                      <span>Total Average Support</span>
                      <span className="text-primary">$5,200</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Celebrating Success Stories</h2>
              <p className="text-xl text-muted-foreground">Families whose dreams we've helped make come true</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">The Patel Family</CardTitle>
                  <CardDescription className="text-center">Traditional celebration</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "We never thought we could give our daughter the wedding she deserved. 
                    Thanks to Hope Foundation, she had a beautiful traditional ceremony."
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">Maria & Carlos</CardTitle>
                  <CardDescription className="text-center">Community celebration</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "The counseling and planning support helped us start our marriage 
                    on solid ground. Our wedding was perfect and stress-free."
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-warm rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">The Ahmed Family</CardTitle>
                  <CardDescription className="text-center">Cultural integration</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "The program helped us navigate cultural traditions while staying 
                    within our budget. Our son's wedding honored our heritage beautifully."
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How to Help */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Support Marriage Celebrations</h2>
              <p className="text-xl text-muted-foreground">Help families celebrate love without financial stress</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Gift className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Sponsor a Wedding</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Fully or partially sponsor a family's wedding celebration
                  </p>
                  <Button className="w-full bg-gradient-hero">
                    Sponsor Wedding
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Volunteer Coordinator</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Help with wedding planning and coordination as a volunteer
                  </p>
                  <Button className="w-full bg-gradient-hope">
                    Volunteer
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-warm rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Handshake className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Service Provider</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Offer discounted services for photography, catering, or venues
                  </p>
                  <Button className="w-full bg-gradient-warm">
                    Partner With Us
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-hero text-white">
          <div className="container px-6">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-6">Help Families Celebrate Love</h2>
              <p className="text-xl text-primary-lighter mb-8 max-w-2xl mx-auto">
                Every family deserves to celebrate their children's marriages with joy and dignity. 
                Your support makes these precious moments possible.
              </p>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent-light">
                Support Marriage Program
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Marriage;