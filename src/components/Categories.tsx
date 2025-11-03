import { Card } from "@/components/ui/card";
import { Watch, Headphones, Backpack, Camera, Laptop, Smartphone } from "lucide-react";

const categories = [
  { icon: Watch, name: "Smartwatches", count: 24, color: "from-secondary/20 to-secondary/5" },
  { icon: Headphones, name: "Audio", count: 18, color: "from-accent/20 to-accent/5" },
  { icon: Backpack, name: "Accessories", count: 32, color: "from-primary/20 to-primary/5" },
  { icon: Camera, name: "Photography", count: 15, color: "from-secondary/20 to-secondary/5" },
  { icon: Laptop, name: "Computers", count: 21, color: "from-accent/20 to-accent/5" },
  { icon: Smartphone, name: "Mobile", count: 28, color: "from-primary/20 to-primary/5" },
];

const Categories = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Shop by <span className="text-secondary">Category</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our curated collections across all categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <Card
              key={index}
              className={`group p-6 text-center hover:shadow-lg transition-all duration-300 cursor-pointer border-border bg-gradient-to-br ${category.color} animate-fade-in`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-background mb-4 group-hover:scale-110 transition-transform">
                <category.icon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-semibold mb-1">{category.name}</h3>
              <p className="text-sm text-muted-foreground">{category.count} Products</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
