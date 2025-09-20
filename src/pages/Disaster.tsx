import Layout from "@/components/Layout";
import { Waves, AlertTriangle, Home, Users, ArrowRight, CheckCircle, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Disaster = () => {
  const responsePhases = [
    {
      title: "Immediate Response",
      description: "First 72 hours: Emergency rescue, medical aid, temporary shelter, and basic necessities.",
      icon: AlertTriangle,
      timeframe: "0-72 hours"
    },
    {
      title: "Relief Operations",
      description: "Sustained support: Food, water, medical care, and temporary housing for displaced families.",
      icon: Shield,
      timeframe: "1 week - 3 months"
    },
    {
      title: "Recovery & Rebuilding",
      description: "Long-term reconstruction: Infrastructure rebuilding, livelihood restoration, and community healing.",
      icon: Home,
      timeframe: "3 months - 2 years"
    },
    {
      title: "Resilience Building",
      description: "Future preparedness: Training communities, early warning systems, and disaster risk reduction.",
      icon: Users,
      timeframe: "Ongoing"
    }
  ];

  const recentResponses = [
    {
      title: "Hurricane Maria Relief",
      location: "Caribbean Islands",
      date: "2023",
      impact: "15,000 families assisted",
      status: "Recovery Phase"
    },
    {
      title: "Earthquake Response",
      location: "Central Valley",
      date: "2023",
      impact: "8,500 people relocated",
      status: "Rebuilding"
    },
    {
      title: "Flood Relief Operations",
      location: "River Basin Communities",
      date: "2024",
      impact: "12,000 families supported",
      status: "Active Response"
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-warm text-white py-20">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Waves className="h-8 w-8" />
                <span className="text-lg font-semibold">Disaster Relief Program</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">Rapid Response, Lasting Recovery</h1>
              <p className="text-xl text-accent-lighter leading-relaxed mb-8">
                When disaster strikes, we're among the first to respond and the last to leave. 
                Our comprehensive disaster relief program provides immediate emergency aid, 
                supports long-term recovery, and builds community resilience for the future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-accent hover:bg-gray-100">
                  Emergency Donation
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Join Response Team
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
                <div className="text-4xl font-bold text-accent mb-2">25+</div>
                <div className="text-muted-foreground">Disaster Responses</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">100,000+</div>
                <div className="text-muted-foreground">People Assisted</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">48</div>
                <div className="text-muted-foreground">Hour Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">85%</div>
                <div className="text-muted-foreground">Recovery Success Rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* Response Phases */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Disaster Response Approach</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive support from immediate rescue to long-term community resilience building.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {responsePhases.map((phase, index) => (
                <Card key={index} className="hover:shadow-soft transition-all duration-300 text-center">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-warm rounded-full mx-auto mb-4 flex items-center justify-center">
                      <phase.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-lg">{phase.title}</CardTitle>
                    <Badge variant="secondary" className="mx-auto">{phase.timeframe}</Badge>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {phase.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Recent Responses */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Recent Disaster Responses</h2>
              <p className="text-xl text-muted-foreground">Our active and completed relief operations</p>
            </div>

            <div className="space-y-6">
              {recentResponses.map((response, index) => (
                <Card key={index} className="hover:shadow-soft transition-all duration-300">
                  <div className="grid lg:grid-cols-4 gap-4 p-6">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">{response.title}</h3>
                      <p className="text-muted-foreground">{response.location}</p>
                    </div>
                    <div className="text-center lg:text-left">
                      <div className="text-lg font-semibold text-primary">{response.date}</div>
                      <div className="text-sm text-muted-foreground">Response Year</div>
                    </div>
                    <div className="text-center lg:text-left">
                      <div className="text-lg font-semibold text-secondary">{response.impact}</div>
                      <div className="text-sm text-muted-foreground">People Helped</div>
                    </div>
                    <div className="text-center lg:text-right">
                      <Badge 
                        variant={response.status === "Active Response" ? "default" : "secondary"}
                        className={response.status === "Active Response" ? "bg-accent text-white" : ""}
                      >
                        {response.status}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Preparedness */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Building Community Resilience</h2>
              <p className="text-xl text-muted-foreground">Preparing communities for future disasters</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-warm rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Early Warning Systems</h3>
                    <p className="text-muted-foreground">Installing and maintaining alert systems to give communities advance notice of approaching disasters.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-warm rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Community Training</h3>
                    <p className="text-muted-foreground">Teaching first aid, evacuation procedures, and emergency response skills to local volunteers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-warm rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Infrastructure Strengthening</h3>
                    <p className="text-muted-foreground">Improving buildings, bridges, and critical infrastructure to withstand natural disasters.</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-accent-lighter p-8 rounded-2xl">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Disaster Preparedness Kit</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>Emergency supplies distributed</span>
                      <span className="font-semibold">15,000 kits</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Communities trained</span>
                      <span className="font-semibold">85 locations</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Response volunteers trained</span>
                      <span className="font-semibold">1,200 people</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Early warning systems installed</span>
                      <span className="font-semibold">45 systems</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How to Help */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">How You Can Help</h2>
              <p className="text-xl text-muted-foreground">Support disaster relief and preparedness efforts</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-warm rounded-full mx-auto mb-4 flex items-center justify-center">
                    <AlertTriangle className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Emergency Fund</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Contribute to our rapid response fund for immediate disaster relief
                  </p>
                  <Button className="w-full bg-gradient-warm">
                    Donate Now
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Response Team</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Join our trained volunteer response team for disaster relief operations
                  </p>
                  <Button className="w-full bg-gradient-hero">
                    Join Team
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Preparedness Program</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Support community training and early warning system installation
                  </p>
                  <Button className="w-full bg-gradient-hope">
                    Support Program
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-warm text-white">
          <div className="container px-6">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-6">Be Ready to Help When Disaster Strikes</h2>
              <p className="text-xl text-accent-lighter mb-8 max-w-2xl mx-auto">
                Your support enables us to respond quickly when communities need us most. 
                Together, we can help rebuild lives and create more resilient communities.
              </p>
              <Button size="lg" className="bg-white text-accent hover:bg-gray-100">
                Support Disaster Relief
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Disaster;