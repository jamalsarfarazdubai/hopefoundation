import Layout from "@/components/Layout";
import { GraduationCap, BookOpen, Users, Award, ArrowRight, CheckCircle, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const Education = () => {
  const initiatives = [
    {
      title: "Scholarship Programs",
      description: "Full and partial scholarships for students from underprivileged backgrounds to pursue their education.",
      beneficiaries: "5,000+ students",
      icon: Award
    },
    {
      title: "School Infrastructure",
      description: "Building and renovating schools, libraries, and learning centers in underserved communities.",
      beneficiaries: "150+ schools",
      icon: BookOpen
    },
    {
      title: "Teacher Training",
      description: "Professional development programs for educators to improve teaching quality and methodologies.",
      beneficiaries: "2,000+ teachers",
      icon: Users
    },
    {
      title: "Digital Learning",
      description: "Providing computers, tablets, and internet access to bridge the digital divide in education.",
      beneficiaries: "300+ digital labs",
      icon: Globe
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
                <GraduationCap className="h-8 w-8" />
                <span className="text-lg font-semibold">Education Support Program</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">Empowering Through Education</h1>
              <p className="text-xl text-primary-lighter leading-relaxed mb-8">
                We believe education is the foundation of empowerment. Our comprehensive education support program 
                provides scholarships, infrastructure, teacher training, and digital resources to ensure every child 
                has access to quality education.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent-light">
                  Support Education
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Volunteer as Tutor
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
                <div className="text-4xl font-bold text-primary mb-2">15,000+</div>
                <div className="text-muted-foreground">Students Supported</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">150+</div>
                <div className="text-muted-foreground">Schools Built/Renovated</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">2,000+</div>
                <div className="text-muted-foreground">Teachers Trained</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">95%</div>
                <div className="text-muted-foreground">Graduation Rate</div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Initiatives */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Education Initiatives</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Comprehensive programs that address every aspect of education from early childhood to higher education.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {initiatives.map((initiative, index) => (
                <Card key={index} className="hover:shadow-soft transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-hero rounded-lg flex items-center justify-center">
                        <initiative.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{initiative.title}</CardTitle>
                        <div className="text-sm font-medium text-primary">{initiative.beneficiaries}</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {initiative.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Success Stories */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Success Stories</h2>
              <p className="text-xl text-muted-foreground">Real impact, real lives changed</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">Maria's Journey</CardTitle>
                  <CardDescription className="text-center">From village to university</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "Thanks to the scholarship program, I was able to complete my engineering degree. 
                    Now I'm working to bring clean water to my home village."
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">Riverside Elementary</CardTitle>
                  <CardDescription className="text-center">Infrastructure transformation</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "The new library and computer lab have transformed our school. Student engagement 
                    and test scores have improved dramatically."
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-warm rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">Teacher Training Impact</CardTitle>
                  <CardDescription className="text-center">Professional development</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "The training programs have given me new tools and confidence. My students are 
                    more engaged and achieving better results than ever before."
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
              <h2 className="text-4xl font-bold text-foreground mb-4">How You Can Help</h2>
              <p className="text-xl text-muted-foreground">Multiple ways to support educational opportunities</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Sponsor a Student</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Provide full or partial scholarships for deserving students
                  </p>
                  <Button className="w-full bg-gradient-hero">
                    Start Sponsoring
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Volunteer as Tutor</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Share your knowledge and help students with their studies
                  </p>
                  <Button className="w-full bg-gradient-hope">
                    Join as Tutor
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-warm rounded-full mx-auto mb-4 flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Donate Supplies</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Contribute books, computers, and learning materials
                  </p>
                  <Button className="w-full bg-gradient-warm">
                    Donate Supplies
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20">
          <div className="container px-6">
            <div className="bg-gradient-hero rounded-2xl p-12 text-center text-white">
              <h2 className="text-4xl font-bold mb-6">Transform Lives Through Education</h2>
              <p className="text-xl text-primary-lighter mb-8 max-w-2xl mx-auto">
                Every donation, every hour volunteered, every supply donated helps break the cycle of poverty 
                and opens doors to a brighter future.
              </p>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent-light">
                Support Education Today
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Education;