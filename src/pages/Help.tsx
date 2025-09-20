import Layout from "@/components/Layout";
import { HelpCircle, Search, BookOpen, Phone, MessageSquare, Users, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Help = () => {
  const helpCategories = [
    {
      title: "Getting Help",
      description: "How to access our support programs and services",
      icon: Users,
      color: "primary",
      link: "#getting-help"
    },
    {
      title: "Volunteering",
      description: "Information about volunteer opportunities and requirements",
      icon: HelpCircle,
      color: "secondary",
      link: "#volunteering"
    },
    {
      title: "Donations",
      description: "How to donate, what we need, and tax information",
      icon: BookOpen,
      color: "accent",
      link: "#donations"
    },
    {
      title: "Programs",
      description: "Detailed information about all our support programs",
      icon: MessageSquare,
      color: "primary",
      link: "#programs"
    }
  ];

  const frequentQuestions = [
    {
      category: "Getting Help",
      questions: [
        {
          question: "Who is eligible for assistance?",
          answer: "Our programs are designed for individuals and families facing financial hardship, educational barriers, food insecurity, or disaster-related challenges. Specific eligibility criteria vary by program, but generally include income requirements and proof of need."
        },
        {
          question: "How do I apply for assistance?",
          answer: "You can apply online through our website, visit any of our regional offices, or call our helpline at +1-800-HELP-NOW. Our staff will guide you through the application process and help determine which programs best meet your needs."
        },
        {
          question: "How long does the application process take?",
          answer: "Emergency assistance applications are processed within 24-48 hours. Other programs typically take 1-2 weeks for review and approval. We'll keep you informed throughout the process and provide updates on your application status."
        }
      ]
    },
    {
      category: "Volunteering",
      questions: [
        {
          question: "What volunteer opportunities are available?",
          answer: "We offer diverse volunteer opportunities including food distribution, tutoring, disaster response, administrative support, fundraising, and program coordination. Both one-time and ongoing volunteer positions are available."
        },
        {
          question: "Do I need special skills or training?",
          answer: "While some positions require specific skills, many volunteer roles are open to anyone willing to help. We provide training for all volunteers, and our coordinators will match you with opportunities that fit your skills and interests."
        },
        {
          question: "How much time commitment is required?",
          answer: "Time commitments vary by role. Some volunteers help for just a few hours during events, while others commit to regular weekly or monthly schedules. We work with your availability to find the right fit."
        }
      ]
    },
    {
      category: "Donations",
      questions: [
        {
          question: "What types of donations do you accept?",
          answer: "We accept monetary donations, food items, clothing, educational supplies, and emergency relief materials. For specific current needs, check our website or contact our donation coordinator at donations@hopefoundation.org."
        },
        {
          question: "Are donations tax-deductible?",
          answer: "Yes, Hope Foundation is a registered 501(c)(3) nonprofit organization. All donations are tax-deductible to the full extent allowed by law. We provide receipts for all donations for your tax records."
        },
        {
          question: "How do I know my donation is being used effectively?",
          answer: "We publish annual impact reports and financial statements showing exactly how donations are used. 85% of donations go directly to programs, with detailed breakdowns available on our transparency page."
        }
      ]
    }
  ];

  const quickLinks = [
    { title: "Apply for Emergency Aid", description: "Immediate assistance for crisis situations", link: "/emergency-aid" },
    { title: "Volunteer Application", description: "Join our team of dedicated volunteers", link: "/volunteer" },
    { title: "Donation Portal", description: "Make a secure online donation", link: "/donate" },
    { title: "Program Directory", description: "Browse all available support programs", link: "/programs" },
    { title: "Contact Directory", description: "Find the right person to help you", link: "/contact" },
    { title: "Resource Library", description: "Educational materials and guides", link: "/resources" }
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-hero text-white py-20">
          <div className="container px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <HelpCircle className="h-8 w-8" />
                <span className="text-lg font-semibold">Help Center</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">How Can We Help You?</h1>
              <p className="text-xl text-primary-lighter leading-relaxed mb-8">
                Find answers to common questions, learn about our programs, 
                or get step-by-step guidance on accessing our services.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input 
                    type="search" 
                    placeholder="Search for help topics, programs, or questions..."
                    className="pl-12 py-3 text-lg bg-white/10 border-white/20 text-white placeholder:text-white/70"
                  />
                  <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-accent text-accent-foreground hover:bg-accent-light">
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Help Categories */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Browse Help Topics</h2>
              <p className="text-xl text-muted-foreground">Choose a category to find specific information</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {helpCategories.map((category, index) => (
                <Card key={index} className="text-center hover:shadow-soft transition-all duration-300 group cursor-pointer">
                  <CardHeader>
                    <div className={`
                      w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform
                      ${category.color === 'primary' ? 'bg-gradient-hero' : 
                        category.color === 'secondary' ? 'bg-gradient-hope' : 
                        'bg-gradient-warm'}
                    `}>
                      <category.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {category.title}
                    </CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="group-hover:bg-primary-lighter group-hover:text-primary">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Quick Links</h2>
              <p className="text-xl text-muted-foreground">Fast access to commonly needed resources</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quickLinks.map((link, index) => (
                <Card key={index} className="hover:shadow-soft transition-all duration-300 group cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {link.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">{link.description}</p>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground">Common questions organized by topic</p>
            </div>

            <div className="max-w-4xl mx-auto">
              {frequentQuestions.map((category, categoryIndex) => (
                <div key={categoryIndex} className="mb-12">
                  <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <CheckCircle className="h-6 w-6 text-primary" />
                    {category.category}
                  </h3>
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((faq, faqIndex) => (
                      <AccordionItem key={faqIndex} value={`${categoryIndex}-${faqIndex}`} className="border rounded-lg px-6">
                        <AccordionTrigger className="text-left hover:text-primary">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Still Need Help */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Still Need Help?</h2>
              <p className="text-xl text-muted-foreground">Our support team is here to assist you</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hero rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Phone className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Call Us</CardTitle>
                  <CardDescription>Speak directly with our support team</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="font-semibold text-primary">+1-800-HELP-NOW</div>
                    <div className="text-sm text-muted-foreground">24/7 Emergency Line</div>
                  </div>
                  <div>
                    <div className="font-semibold text-secondary">+1-555-HOPE-123</div>
                    <div className="text-sm text-muted-foreground">General Support (9AM-6PM)</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-hope rounded-full mx-auto mb-4 flex items-center justify-center">
                    <MessageSquare className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Live Chat</CardTitle>
                  <CardDescription>Get instant help through our chat system</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Available Monday-Friday, 9AM-6PM
                  </p>
                  <Button className="w-full bg-gradient-hope">
                    Start Chat
                  </Button>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-warm rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>Visit an Office</CardTitle>
                  <CardDescription>Meet with our team in person</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    4 regional offices with multilingual staff
                  </p>
                  <Button className="w-full bg-gradient-warm">
                    Find Locations
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Help Others */}
        <section className="py-20 bg-gradient-hope text-white">
          <div className="container px-6">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-6">Help Others Find Help</h2>
              <p className="text-xl text-secondary-lighter mb-8 max-w-2xl mx-auto">
                Know someone who could benefit from our services? Share our resources 
                or help them connect with our support team.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-secondary hover:bg-gray-100">
                  Share Resources
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Refer Someone
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Help;