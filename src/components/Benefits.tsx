import { Truck, Shield, Headphones, RefreshCcw } from "lucide-react";
import { Card } from "@/components/ui/card";

const benefits = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $100. Fast delivery to your doorstep worldwide.",
  },
  {
    icon: Shield,
    title: "Secure Payment",
    description: "100% secure transactions with industry-leading encryption.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Expert customer service team ready to assist you anytime.",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    description: "30-day hassle-free returns on all products, no questions asked.",
  },
];

const Benefits = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <Card 
              key={index} 
              className="p-8 text-center hover:shadow-lg transition-all duration-300 border-border bg-card animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 mb-6">
                <benefit.icon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
