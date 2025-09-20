import { Heart, Menu, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-4">
          <SidebarTrigger />
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-hero">
              <Heart className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">Hope Foundation</h1>
              <p className="text-xs text-muted-foreground">Empowering Communities</p>
            </div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <a href="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            About
          </a>
          <a href="/programs" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Programs
          </a>
          <a href="/impact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Impact
          </a>
          <a href="/contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
            <Phone className="h-3 w-3" />
            <span>+1-800-HELP</span>
            <Mail className="h-3 w-3 ml-2" />
            <span>help@hopefoundation.org</span>
          </div>
          <Button size="sm" className="bg-gradient-warm shadow-warm">
            Donate Now
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;