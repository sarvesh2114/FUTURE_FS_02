import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrendingUp, Heart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";

const trendingProducts = [
  { id: 4, name: "Smart Fitness Tracker", price: 129.99, image: product1, discount: 20 },
  { id: 5, name: "Premium Noise Cancelling Buds", price: 89.99, image: product2, discount: 15 },
  { id: 6, name: "Leather Tech Organizer", price: 79.99, image: product3, discount: 25 },
];

const TrendingProducts = () => {
  const { addItem } = useCart();

  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-secondary/10 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
            <TrendingUp className="w-4 h-4 text-secondary" />
            <span className="text-sm font-semibold text-secondary">Hot Right Now</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Trending <span className="text-secondary">This Week</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Most popular items flying off our shelves
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {trendingProducts.map((product, index) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-border hover:shadow-xl transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    -{product.discount}%
                  </span>
                </div>
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart className="w-4 h-4" />
                </Button>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 group-hover:text-secondary transition-colors">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-secondary">
                      ${product.price}
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      ${(product.price / (1 - product.discount / 100)).toFixed(2)}
                    </span>
                  </div>
                  <Button
                    onClick={() =>
                      addItem({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                      })
                    }
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Add to Cart
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
