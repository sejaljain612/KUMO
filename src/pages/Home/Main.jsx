
import Categories from "./Categories";
import Gallery from "./Gallery";
import Hero from "./Hero";
import NewsSection from "./NewsSection";
import Products from "./Products";
import ServiceHighlights from "./ServiceHighlights";
import TrendingProducts from "./TrendingProducts";
export default function Main() {
  return (
    <>
      <Hero />
      <Categories />
     <Products />
     <TrendingProducts />
     <NewsSection />
     <Gallery />
     <ServiceHighlights />
    </>
  );
}
