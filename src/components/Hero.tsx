import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-secondary/20">
        <div className="absolute inset-0 opacity-30">
          <img 
            src={heroImage} 
            alt="Hero background" 
            className="w-full h-full object-cover mix-blend-overlay"
          />
        </div>
      </div>
      
      {/* Animated glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-secondary/10 backdrop-blur-sm border border-secondary/20 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-secondary" />
            <span className="text-sm text-primary-foreground font-medium">New Collection Available</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 leading-tight">
            Elevate Your
            <span className="block bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              Lifestyle
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Discover premium products crafted for those who demand excellence. 
            Experience luxury, innovation, and timeless design.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-secondary hover:bg-secondary/90 text-primary font-semibold px-8 py-6 text-lg group shadow-lg shadow-secondary/20 hover:shadow-xl hover:shadow-secondary/30 transition-all"
            >
              Shop Now
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm px-8 py-6 text-lg"
            >
              Explore Collections
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 pt-16 border-t border-primary-foreground/10">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">50K+</div>
              <div className="text-sm text-primary-foreground/60">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">4.9/5</div>
              <div className="text-sm text-primary-foreground/60">Average Rating</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">100+</div>
              <div className="text-sm text-primary-foreground/60">Premium Products</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
