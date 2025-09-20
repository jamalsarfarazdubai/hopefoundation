import { ArrowRight, Heart, Users, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-charity.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative min-h-[70vh] flex items-center">
        <div className="container px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-medium text-primary-lighter">
                  <Heart className="h-4 w-4" />
                  <span>Making a Difference Since 2010</span>
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Empowering
                  <span className="block text-accent-light">Communities</span>
                  Through Hope
                </h1>
                <p className="text-xl text-primary-lighter leading-relaxed">
                  We provide comprehensive support to those in need through education, disaster relief, 
                  food assistance, and life-changing programs that build stronger communities.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent-light shadow-warm">
                  Donate Now
                  <Heart className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  Learn More
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-light">50K+</div>
                  <div className="text-sm text-primary-lighter">Lives Impacted</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-light">120+</div>
                  <div className="text-sm text-primary-lighter">Communities</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent-light">15</div>
                  <div className="text-sm text-primary-lighter">Years Strong</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full bg-accent-light/20 rounded-2xl" />
              <img 
                src={heroImage} 
                alt="Hope Foundation helping communities through education, disaster relief, and support programs"
                className="relative w-full h-[500px] object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-soft">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-hope rounded-lg">
                    <Users className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">2,500+</div>
                    <div className="text-sm text-muted-foreground">Active Volunteers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;