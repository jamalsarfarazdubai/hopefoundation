import Layout from "@/components/Layout";
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Support",
      details: ["+1-800-HELP-NOW", "+1-555-HOPE-123"],
      description: "Available 24/7 for emergencies",
      color: "primary"
    },
    {
      icon: Mail,
      title: "Email Support",
      details: ["help@hopefoundation.org", "emergency@hopefoundation.org"],
      description: "Response within 24 hours",
      color: "secondary"
    },
    {
      icon: MapPin,
      title: "Main Office",
      details: ["123 Hope Street", "Community Center, State 12345"],
      description: "Mon-Fri: 9AM-6PM",
      color: "accent"
    },
    {
      icon: Globe,
      title: "Regional Offices",
      details: ["4 Regional Centers", "Available in 15 languages"],
      description: "Serving communities worldwide",
      color: "primary"
    }
  ];

  const officeLocations = [
    {
      name: "Headquarters",
      address: "123 Hope Street, Community Center, State 12345",
      phone: "+1-555-HOPE-123",
      email: "headquarters@hopefoundation.org",
      hours: "Mon-Fri: 9AM-6PM, Sat: 10AM-4PM"
    },
    {
      name: "North Regional Office",
      address: "456 North Ave, Northern City, State 67890",
      phone: "+1-555-NORTH-1",
      email: "north@hopefoundation.org",
      hours: "Mon-Fri: 8AM-5PM"
    },
    {
      name: "South Regional Office",
      address: "789 South Blvd, Southern Town, State 54321",
      phone: "+1-555-SOUTH-1",
      email: "south@hopefoundation.org",
      hours: "Mon-Fri: 9AM-6PM"
    },
    {
      name: "Emergency Response Center",
      address: "24/7 Mobile Response Units",
      phone: "+1-800-HELP-NOW",
      email: "emergency@hopefoundation.org",
      hours: "24/7 Emergency Response"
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
                <MessageSquare className="h-8 w-8" />
                <span className="text-lg font-semibold">Contact Us</span>
              </div>
              <h1 className="text-5xl font-bold mb-6">We're Here to Help</h1>
              <p className="text-xl text-primary-lighter leading-relaxed">
                Whether you need assistance, want to volunteer, or have questions about our programs, 
                our dedicated team is ready to support you. Reach out to us anytime.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Contact Info */}
        <section className="py-20">
          <div className="container px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => (
                <Card key={index} className="text-center hover:shadow-soft transition-all duration-300">
                  <CardHeader>
                    <div className={`
                      w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center
                      ${info.color === 'primary' ? 'bg-gradient-hero' : 
                        info.color === 'secondary' ? 'bg-gradient-hope' : 
                        'bg-gradient-warm'}
                    `}>
                      <info.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{info.title}</CardTitle>
                    <CardDescription>{info.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {info.details.map((detail, idx) => (
                      <div key={idx} className={`
                        font-semibold
                        ${info.color === 'primary' ? 'text-primary' : 
                          info.color === 'secondary' ? 'text-secondary' : 
                          'text-accent'}
                      `}>
                        {detail}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Office Locations */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-foreground mb-4">Send Us a Message</h2>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </div>

                <Card>
                  <CardContent className="p-6">
                    <form className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input id="firstName" placeholder="Enter your first name" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input id="lastName" placeholder="Enter your last name" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="Enter your email" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="Enter your phone number" />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a subject" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General Inquiry</SelectItem>
                            <SelectItem value="volunteer">Volunteer Opportunities</SelectItem>
                            <SelectItem value="donation">Donation Questions</SelectItem>
                            <SelectItem value="programs">Program Information</SelectItem>
                            <SelectItem value="emergency">Emergency Assistance</SelectItem>
                            <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea 
                          id="message" 
                          placeholder="Tell us how we can help you..."
                          rows={5}
                        />
                      </div>

                      <Button className="w-full bg-gradient-hero" size="lg">
                        Send Message
                        <Send className="ml-2 h-5 w-5" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Office Locations */}
              <div>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-foreground mb-4">Our Offices</h2>
                  <p className="text-muted-foreground">
                    Visit us at any of our locations or contact the office nearest to you.
                  </p>
                </div>

                <div className="space-y-6">
                  {officeLocations.map((office, index) => (
                    <Card key={index} className="hover:shadow-soft transition-all duration-300">
                      <CardHeader>
                        <CardTitle className="text-xl text-foreground">{office.name}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-primary mt-0.5" />
                          <span className="text-muted-foreground">{office.address}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-5 w-5 text-secondary" />
                          <span className="text-muted-foreground">{office.phone}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-accent" />
                          <span className="text-muted-foreground">{office.email}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <Clock className="h-5 w-5 text-primary" />
                          <span className="text-muted-foreground">{office.hours}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Contact */}
        <section className="py-20">
          <div className="container px-6">
            <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-destructive/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Phone className="h-8 w-8 text-destructive" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Emergency Contact</h2>
              <p className="text-muted-foreground mb-6">
                If you're facing a life-threatening emergency or immediate crisis, 
                please contact our 24/7 emergency response team.
              </p>
              <div className="space-y-2">
                <div className="text-2xl font-bold text-destructive">+1-800-HELP-NOW</div>
                <div className="text-muted-foreground">Available 24 hours a day, 7 days a week</div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-muted/30">
          <div className="container px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground">Common questions and quick answers</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>How quickly do you respond to requests?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    We aim to respond to all inquiries within 24 hours. Emergency requests 
                    are handled immediately, typically within 1-2 hours.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Do you provide services in multiple languages?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Yes, we offer services in 15 languages and have multilingual staff 
                    at all our regional offices to better serve diverse communities.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>How can I volunteer with your organization?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Contact our volunteer coordinator at volunteer@hopefoundation.org 
                    or call +1-555-VOLUNTEER. We have opportunities for all skill levels.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Can I visit your offices without an appointment?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    While walk-ins are welcome, we recommend scheduling an appointment 
                    to ensure someone is available to assist you properly.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-hope text-white">
          <div className="container px-6">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
              <p className="text-xl text-secondary-lighter mb-8 max-w-2xl mx-auto">
                Whether you need help or want to help others, we're here for you. 
                Join our community of changemakers today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-secondary hover:bg-gray-100">
                  <Users className="mr-2 h-5 w-5" />
                  Get Involved
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Ask a Question
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;