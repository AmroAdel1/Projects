import FeaturesStrip from "@/components/myComponents/Features/Home/FeaturesStrip/FeaturesStrip"
import HeroSlider from "@/components/myComponents/Features/Home/SwiperSlider/HeroSlider"
import PromoBanners from "@/components/myComponents/Features/Home/Promo/PromoBanners"
import NewsletterSection from "@/components/myComponents/Features/Home/Newsletter/NewsletterSection"
import CategoriesSection from "@/components/myComponents/Features/Home/Categories/CategoriesSection"
import FeaturedProducts from "@/components/myComponents/Features/Home/FeaturedProducts/FeaturedProducts"

export default function Page() {
  return (
    <>
      <HeroSlider />
      <FeaturesStrip />
      <CategoriesSection />
      <PromoBanners />
      <FeaturedProducts />
      <NewsletterSection />
    </>
  )
}
