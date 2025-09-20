import Layout from "@/components/Layout";
import { TrendingUp, Users, Heart, Target, BarChart3, Award, MapPin, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const Impact = () => {
  const programImpacts = [
    {
      title: "Education Support",
      totalBeneficiaries: "15,000+",
      keyMetrics: [
        { label: "Students with scholarships", value: "5,000" },
        { label: "Schools built/renovated", value: "150" },
        { label: "Teachers trained", value: "2,000" },
        { label: "Graduation rate improvement", value: "35%" }
      ],
      color: "primary"
    },
    {
      title: "Food Relief",
      totalBeneficiaries: "25,000+",
      keyMetrics: [
        { label: "Meals provided", value: "500,000" },
        { label: "Families served monthly", value: "25,000" },
        { label: "Community gardens", value: "200" },
        { label: "Nutrition programs", value: "85" }
      ],
      color: "secondary"
    },
    {
      title: "Disaster Relief",
      totalBeneficiaries: "100,000+",
      keyMetrics: [
        { label: "Disaster responses", value: "25" },
        { label: "Emergency shelters provided", value: "15,000" },
        { label: "Families relocated", value: "8,500" },
        { label: "Recovery programs", value: "45" }
      ],
      color: "accent"
    },
    {
      title: "Marriage Support",
      totalBeneficiaries: "1,200+",
      keyMetrics: [
        { label: "Families supported", value: "1,200" },
        { label: "Financial assistance provided", value: "$2.5M" },
        { label: "Counseling sessions", value: "3,600" },
        { label: "Success rate", value: "95%" }
      ],
      color: "primary"
    }
  ];

  const yearlyGrowth = [
    { year: "2020", beneficiaries: 35000, programs: 3 },
    { year: "2021", beneficiaries: 42000, programs: 4 },
    { year: "2022", beneficiaries: 48000, programs: 4 },
    { year: "2023", beneficiaries: 55000, programs: 4 },
    { year: "2024", beneficiaries: 62000, programs: 4 }
  ];

  const geographicReach = [
    { region: "North Region", communities: 35, beneficiaries: 18500 },
    { region: "South Region", communities: 28, beneficiaries: 15200 },
    { region: "East Region", communities: 32, beneficiaries: 16800 },
    { region: "West Region", communities: 25, beneficiaries: 11500 }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-20">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <TrendingUp className="h-8 w-8" />
                <span className="text-lg font-semibold">Our Impact</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">Measuring Real Change</h1>
              <p className="text-xl text-primary-lighter leading-relaxed">
                Every program, every donation, every volunteer hour creates measurable impact. 
                See how your support translates into real change in communities worldwide.
              </p>
            </div>
          </div>
        </section>

        {/* Overall Impact Stats */}
        <section className="py-20">
          <div className="container px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-primary">141,200+</CardTitle>
                  <CardDescription>Total Lives Impacted</CardDescription>
                </CardHeader>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4 flex items-center justify-center">
                    <MapPin className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-secondary">120</CardTitle>
                  <CardDescription>Communities Served</CardDescription>
                </CardHeader>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-warm rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Target className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-accent">4</CardTitle>
                  <CardDescription>Core Programs</CardDescription>
                </CardHeader>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Calendar className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-3xl font-bold text-primary">15</CardTitle>
                  <CardDescription>Years of Service</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Program Impact Breakdown */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Program Impact Breakdown</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Detailed metrics showing the specific impact of each of our core programs.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {programImpacts.map((program, index) => (
                <Card key={index} className="hover:shadow-soft transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-xl">{program.title}</CardTitle>
                        <CardDescription className="text-lg font-semibold mt-1">
                          {program.totalBeneficiaries} people impacted
                        </CardDescription>
                      </div>
                      <div className={`
                        w-12 h-12 rounded-lg flex items-center justify-center
                        ${program.color === 'primary' ? 'bg-gradient-hero' : 
                          program.color === 'secondary' ? 'bg-gradient-hope' : 
                          'bg-gradient-warm'}
                      `}>
                        <BarChart3 className="h-6 w-6 text-white" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {program.keyMetrics.map((metric, idx) => (
                        <div key={idx} className="flex justify-between items-center">
                          <span className="text-muted-foreground">{metric.label}</span>
                          <span className={`
                            font-semibold
                            ${program.color === 'primary' ? 'text-primary' : 
                              program.color === 'secondary' ? 'text-secondary' : 
                              'text-accent'}
                          `}>
                            {metric.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Growth Over Time */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Growth Over Time</h2>
              <p className="text-xl text-muted-foreground">Our expanding reach and impact year by year</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-6">Beneficiaries Reached Annually</h3>
                <div className="space-y-6">
                  {yearlyGrowth.map((year, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">{year.year}</span>
                        <span className="text-primary font-bold">{year.beneficiaries.toLocaleString()}</span>
                      </div>
                      <Progress 
                        value={(year.beneficiaries / 70000) * 100} 
                        className="h-3"
                      />
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="bg-primary-lighter p-8 rounded-2xl">
                  <h3 className="text-2xl font-bold text-foreground mb-6">Key Achievements</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Award className="h-6 w-6 text-primary" />
                      <div>
                        <div className="font-semibold">UN Recognition</div>
                        <div className="text-sm text-muted-foreground">Outstanding Humanitarian Service 2023</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Target className="h-6 w-6 text-secondary" />
                      <div>
                        <div className="font-semibold">95% Program Success Rate</div>
                        <div className="text-sm text-muted-foreground">Consistently high impact across all programs</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="h-6 w-6 text-accent" />
                      <div>
                        <div className="font-semibold">2,500+ Active Volunteers</div>
                        <div className="text-sm text-muted-foreground">Growing community of dedicated supporters</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Heart className="h-6 w-6 text-primary" />
                      <div>
                        <div className="font-semibold">$15M+ Distributed</div>
                        <div className="text-sm text-muted-foreground">Direct aid and program funding since 2010</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Geographic Reach */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Geographic Reach</h2>
              <p className="text-xl text-muted-foreground">Our impact across different regions</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {geographicReach.map((region, index) => (
                <Card key={index} className="text-center hover:shadow-soft transition-all duration-300">
                  <CardHeader>
                    <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                      <MapPin className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-lg">{region.region}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{region.communities}</div>
                      <div className="text-sm text-muted-foreground">Communities</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-secondary">{region.beneficiaries.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Beneficiaries</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Stories */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Stories Behind the Numbers</h2>
              <p className="text-xl text-muted-foreground">Real people, real change</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">Education Success</CardTitle>
                  <CardDescription className="text-center">From dropout to doctor</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "Thanks to the scholarship program, I completed medical school. 
                    Now I run a clinic serving my home community of 5,000 people."
                  </p>
                  <div className="text-center mt-4">
                    <span className="text-sm font-semibold text-primary">- Dr. Sarah M.</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">Food Security</CardTitle>
                  <CardDescription className="text-center">Community transformation</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "Our community garden now feeds 200 families year-round. 
                    We've gone from food insecurity to food independence."
                  </p>
                  <div className="text-center mt-4">
                    <span className="text-sm font-semibold text-secondary">- Maria L., Community Leader</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-warm rounded-full mx-auto mb-4"></div>
                  <CardTitle className="text-center">Disaster Recovery</CardTitle>
                  <CardDescription className="text-center">Rebuilding stronger</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-center">
                    "After the hurricane, we didn't just rebuild - we built back better. 
                    Our new infrastructure serves 10,000 residents safely."
                  </p>
                  <div className="text-center mt-4">
                    <span className="text-sm font-semibold text-accent">- James R., Mayor</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Future Goals */}
        <section className="py-20 bg-gradient-hero text-white">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our 2025 Goals</h2>
              <p className="text-xl text-primary-lighter max-w-2xl mx-auto">
                Building on our success to reach even more communities in need
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">75,000</div>
                <div className="text-primary-lighter">People to Impact</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">150</div>
                <div className="text-primary-lighter">Communities to Reach</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">$20M</div>
                <div className="text-primary-lighter">Aid to Distribute</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">5,000</div>
                <div className="text-primary-lighter">Volunteers to Engage</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Impact;