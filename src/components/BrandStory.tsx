import { Button } from "@/components/ui/button";
import { Award, Users, Globe, Heart } from "lucide-react";

const stats = [
  { icon: Award, value: "10+", label: "Years Excellence" },
  { icon: Users, value: "50K+", label: "Happy Customers" },
  { icon: Globe, value: "120+", label: "Countries" },
  { icon: Heart, value: "99%", label: "Satisfaction Rate" },
];

const BrandStory = () => {
  return (
    <section className="py-20 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Crafting Excellence
              <span className="block text-secondary">Since 2014</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We believe that everyone deserves access to premium quality products. 
              Our mission is to curate the finest selection of innovative, stylish, 
              and functional items that elevate your everyday life.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every product we offer is carefully selected and tested by our team 
              to ensure it meets our rigorous standards for quality, design, and sustainability.
            </p>
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Learn More About Us
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6 animate-slide-in-right">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 mb-4">
                  <stat.icon className="w-6 h-6 text-secondary" />
                </div>
                <div className="text-3xl font-bold text-secondary mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
