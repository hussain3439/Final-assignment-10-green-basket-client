import WhyChooseUs from "@/components/home/ChooseUs"
import Faq from "@/components/home/FAQ"
import ShopByCategory from "@/components/home/ShopByCategory"
import FeaturedProducts from "@/components/home/FeaturedProducts"
import SpecialOffers from "@/components/home/SpecialOffers"
import Banner from "@/components/shared/Banner"
import { Navbar } from "@/components/shared/Navbar"
import Footer from "@/components/shared/Footer"

export default function Page() {
  return (
    <div>
      <Navbar />

      <Banner />
      <FeaturedProducts />
      <WhyChooseUs />
      <SpecialOffers />
      <ShopByCategory />
      <Faq />
      <Footer />
    </div>
  )
}
