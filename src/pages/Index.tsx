import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/FeaturedProducts";
import PromoBanner from "@/components/PromoBanner";
import TrendingProducts from "@/components/TrendingProducts";
import Benefits from "@/components/Benefits";
import BrandStory from "@/components/BrandStory";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <PromoBanner />
      <TrendingProducts />
      <Benefits />
      <BrandStory />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
