import WhyChooseUs from "@/components/home/ChooseUs"
import Faq from "@/components/home/FAQ"
import ShopByCategory from "@/components/home/ShopByCategory"
import FeaturedProducts from "@/components/home/FeaturedProducts"
import SpecialOffers from "@/components/home/SpecialOffers"
import Banner from "@/components/shared/Banner"
import { Navbar } from "@/components/shared/Navbar"

export default function Page() {
  return (
    <div>
      <Navbar />

      <Banner />
      <FeaturedProducts />
      <SpecialOffers />
      <WhyChooseUs/>
      <ShopByCategory/>
      <Faq/>
    </div>
  )
}
