"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Autoplay from "embla-carousel-autoplay"
import { motion, MotionConfig, type Variants } from "framer-motion"
import { ArrowRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"

/* ---------------------------------------------------------
   ১. তিনটা banner এর তথ্য (শুধু এখানে বদলালেই banner বদলে যাবে)
--------------------------------------------------------- */
const slides = [
  {
    id: 1,
    badge: "🌿 100% Fresh & Organic",
    title: "Farm-fresh vegetables,",
    highlight: "every single day.",
    description:
      "Shop crisp, fresh vegetables picked straight from local farms and delivered to your kitchen.",
    buttonText: "Shop Vegetables",
    href: "/products",
    gradient: "from-green-600 via-green-800 to-emerald-950",
    highlightColor: "text-green-300",
    mainEmoji: "🧺",
    emojis: ["🥦", "🥕", "🌽"],
  },
  {
    id: 2,
    badge: "🔥 Weekend Offer",
    title: "Sweet fruits,",
    highlight: "sweeter savings.",
    description:
      "Get up to 30% off on seasonal fruits this weekend. Fresh, juicy and full of flavor.",
    buttonText: "Grab the Offer",
    href: "/offers",
    gradient: "from-orange-500 via-orange-700 to-red-950",
    highlightColor: "text-yellow-300",
    mainEmoji: "🍉",
    emojis: ["🍎", "🍋", "🍇"],
  },
  {
    id: 3,
    badge: "🚚 Fast Delivery",
    title: "Groceries at your door",
    highlight: "in just 30 minutes.",
    description:
      "Order anytime and track your delivery live. Free delivery on all orders over $20.",
    buttonText: "Order Now",
    href: "/products",
    gradient: "from-teal-500 via-emerald-700 to-slate-950",
    highlightColor: "text-teal-200",
    mainEmoji: "🚚",
    emojis: ["📦", "🛒", "⏱️"],
  },
]

// ছোট emoji গুলোর জায়গা (প্রতিটা slide এ একই)
const emojiPositions = [
  "top-2 left-6",
  "top-10 right-4",
  "bottom-4 left-10",
]

/* ---------------------------------------------------------
   ২. Animation এর নিয়ম (variants)
--------------------------------------------------------- */
// লেখাগুলো একটার পর একটা আসবে
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

// নিচ থেকে উঠে আসবে
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

// ওঠা-নামা (floating) animation
function float(distance: number, duration: number, delay = 0) {
  return {
    animate: { y: [0, -distance, 0] },
    transition: {
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  }
}

/* ---------------------------------------------------------
   ৩. একটা banner slide এর UI
   isActive = এই slide টা এখন দেখা যাচ্ছে কিনা
--------------------------------------------------------- */
type Slide = (typeof slides)[number]

function BannerSlide({ slide, isActive }: { slide: Slide; isActive: boolean }) {
  // active হলে "show", না হলে "hidden" => slide বদলালে animation আবার চলবে
  const state = isActive ? "show" : "hidden"

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${slide.gradient}`}
    >
      {/* পেছনের ঝাপসা বৃত্ত */}
      <div className="absolute -top-24 -right-24 size-80 rounded-full bg-white/15 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 size-80 rounded-full bg-black/30 blur-3xl" />

      <div className="relative grid min-h-[500px] items-center gap-8 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">
        {/* বাম পাশ: লেখা */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={state}
          className="space-y-5 text-white"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur"
          >
            {slide.badge}
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl"
          >
            {slide.title}
            <br />
            <span className={slide.highlightColor}>{slide.highlight}</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="max-w-md text-sm leading-relaxed text-white/80 sm:text-base"
          >
            {slide.description}
          </motion.p>

          <motion.div variants={fadeUp}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block"
            >
              <Link
                href={slide.href}
                className={`${buttonVariants({ size: "lg" })} h-12 bg-white px-6 text-neutral-900 hover:bg-neutral-100`}
              >
                {slide.buttonText}
                <ArrowRight className="size-4" />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ডান পাশ: emoji ছবি */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto flex h-64 w-full max-w-sm items-center justify-center sm:h-80"
        >
          <div className="absolute size-60 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm sm:size-72" />

          {/* বড় emoji */}
          <motion.div
            {...float(10, 3.5)}
            className="relative text-8xl sm:text-9xl"
          >
            {slide.mainEmoji}
          </motion.div>

          {/* ছোট emoji গুলো */}
          {slide.emojis.map((emoji, index) => (
            <motion.span
              key={emoji}
              {...float(12, 3 + index * 0.5, index * 0.4)}
              className={`absolute text-4xl sm:text-5xl ${emojiPositions[index]}`}
            >
              {emoji}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------
   ৪. Carousel (সবকিছু একসাথে)
--------------------------------------------------------- */
export default function HeroCarousel() {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  // নিজে নিজে slide হবে (৪.৫ সেকেন্ড পর পর), মাউস রাখলে থামবে
  const [autoplay] = useState(() =>
    Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true })
  )

  // এখন কোন slide দেখা যাচ্ছে সেটা জানার জন্য
  useEffect(() => {
    if (!api) return

    const onSelect = () => setCurrent(api.selectedScrollSnap())
    api.on("select", onSelect)

    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  return (
    // reducedMotion="user": যাদের device এ animation বন্ধ, তাদের জন্য animation বন্ধ থাকবে
    <MotionConfig reducedMotion="user">
      <section className="px-4 py-6 sm:px-6 lg:px-8 ">
        <div className="relative mx-auto w-full max-w-7xl ">
          <Carousel
            setApi={setApi}
            opts={{ loop: true }}
            plugins={[autoplay]}
            className="w-full"
          >
            <CarouselContent>
              {slides.map((slide, index) => (
                <CarouselItem key={slide.id}>
                  <BannerSlide slide={slide} isActive={current === index} />
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* আগের / পরের বাটন (মোবাইলে লুকানো) */}
            <CarouselPrevious className="left-4 hidden border-white/20 bg-black/30 text-white hover:bg-black/50 hover:text-white sm:flex" />
            <CarouselNext className="right-4 hidden border-white/20 bg-black/30 text-white hover:bg-black/50 hover:text-white sm:flex" />
          </Carousel>

          {/* নিচের ডট (dots) */}
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className="py-2"
              >
                <motion.span
                  animate={{
                    width: current === index ? 28 : 8,
                    opacity: current === index ? 1 : 0.5,
                  }}
                  transition={{ duration: 0.3 }}
                  className="block h-2 rounded-full bg-white"
                />
              </button>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}