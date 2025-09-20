import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container px-6 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                <Heart className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Hope Foundation</h3>
                <p className="text-xs text-primary-foreground/80">Empowering Communities</p>
              </div>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Dedicated to creating positive change in communities through education, 
              disaster relief, food assistance, and comprehensive support programs.
            </p>
            <div className="flex gap-3">
              <Button size="icon" variant="ghost" className="hover:bg-primary-light">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-primary-light">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-primary-light">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-primary-light">
                <Linkedin className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-primary-foreground/80 hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#programs" className="text-primary-foreground/80 hover:text-accent transition-colors">Our Programs</a></li>
              <li><a href="#impact" className="text-primary-foreground/80 hover:text-accent transition-colors">Impact Stories</a></li>
              <li><a href="#volunteer" className="text-primary-foreground/80 hover:text-accent transition-colors">Get Involved</a></li>
              <li><a href="#transparency" className="text-primary-foreground/80 hover:text-accent transition-colors">Transparency</a></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Programs</h4>
            <ul className="space-y-4">
              <li><a href="#education" className="text-primary-foreground/80 hover:text-accent transition-colors">Education Support</a></li>
              <li><a href="#food" className="text-primary-foreground/80 hover:text-accent transition-colors">Food Relief</a></li>
              <li><a href="#disaster" className="text-primary-foreground/80 hover:text-accent transition-colors">Disaster Relief</a></li>
              <li><a href="#marriage" className="text-primary-foreground/80 hover:text-accent transition-colors">Marriage Support</a></li>
              <li><a href="#healthcare" className="text-primary-foreground/80 hover:text-accent transition-colors">Healthcare Access</a></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Stay Connected</h4>
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Phone className="h-4 w-4" />
                <span>+1-800-HELP-NOW</span>
              </div>
              <div className="flex items-center gap-3 text-primary-foreground/80">
                <Mail className="h-4 w-4" />
                <span>help@hopefoundation.org</span>
              </div>
              <div className="flex items-start gap-3 text-primary-foreground/80">
                <MapPin className="h-4 w-4 mt-1" />
                <span>123 Hope Street, Community Center, State 12345</span>
              </div>
            </div>
            <div className="space-y-3">
              <h5 className="font-semibold">Newsletter</h5>
              <p className="text-sm text-primary-foreground/80">Get updates on our latest programs and impact stories.</p>
              <div className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-primary-light border-primary-light text-primary-foreground placeholder:text-primary-foreground/60"
                />
                <Button className="bg-accent hover:bg-accent-light text-accent-foreground">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-light mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/80 text-sm">
            © 2024 Hope Foundation. All rights reserved. | 501(c)(3) Tax-Exempt Organization
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#privacy" className="text-primary-foreground/80 hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#terms" className="text-primary-foreground/80 hover:text-accent transition-colors">Terms of Service</a>
            <a href="#financials" className="text-primary-foreground/80 hover:text-accent transition-colors">Financial Reports</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;