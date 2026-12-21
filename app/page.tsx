import WhyChooseUs from "@/components/home/ChooseUs"
import Faq from "@/components/home/FAQ"
import ShopByCategory from "@/components/home/ShopByCategory"
import Banner from "@/components/shared/Banner"
import { Navbar } from "@/components/shared/Navbar"

export default function Page() {
  return (
    <div>
      <Navbar />

      <Banner />
      <WhyChooseUs/>
      <ShopByCategory/>
      <Faq/>
    </div>
  )
}
