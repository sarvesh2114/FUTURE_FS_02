import { Button } from "@/components/ui/button";
import { Gift, Clock } from "lucide-react";

const PromoBanner = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-accent via-accent/90 to-secondary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
              <Gift className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Limited Time Offer</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Flash Sale: Up to 50% Off!
            </h2>
            <p className="text-lg text-primary/80 mb-6">
              Don't miss out on incredible deals. Premium products at unbeatable prices.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
              Shop Flash Sale
            </Button>
          </div>

          <div className="bg-primary/10 backdrop-blur-sm rounded-2xl p-8 text-center">
            <Clock className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse" />
            <div className="text-sm text-primary/80 mb-2">Sale Ends In</div>
            <div className="flex gap-4 text-primary">
              <div>
                <div className="text-3xl font-bold">12</div>
                <div className="text-xs">Hours</div>
              </div>
              <div className="text-3xl font-bold">:</div>
              <div>
                <div className="text-3xl font-bold">34</div>
                <div className="text-xs">Mins</div>
              </div>
              <div className="text-3xl font-bold">:</div>
              <div>
                <div className="text-3xl font-bold">56</div>
                <div className="text-xs">Secs</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
