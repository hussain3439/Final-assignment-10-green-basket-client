"use client"

import Link from "next/link"
import { motion, MotionConfig, type Variants } from "framer-motion"
import { ArrowRight, Leaf, Mail, MapPin, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Image from "next/image"

/* ---------------------------------------------------------
   ১. Footer এর তথ্য (লিংক বদলাতে চাইলে শুধু এখানে বদলান)
--------------------------------------------------------- */
const linkGroups = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Vegetables", href: "/products?category=vegetables" },
      { label: "Fruits", href: "/products?category=fruits" },
      { label: "Offers", href: "/offers" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Farmers", href: "/farmers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Delivery Info", href: "/delivery" },
      { label: "Returns & Refunds", href: "/returns" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
]

const contacts = [
  { icon: MapPin, text: "123 Green Street, Dhaka, Bangladesh" },
  { icon: Phone, text: "+880 1234 567890" },
  { icon: Mail, text: "hello@greenbasket.com" },
]

const socials = ["Facebook", "Instagram", "X"]

/* ---------------------------------------------------------
   ২. Animation (স্ক্রল করে footer এ এলে নিচ থেকে উঠে আসবে)
--------------------------------------------------------- */
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

/* ---------------------------------------------------------
   ৩. Footer
--------------------------------------------------------- */
export default function Footer() {
  return (
    <MotionConfig reducedMotion="user">
      <footer className="px-4 pt-10 pb-6 sm:px-6 lg:px-8">
        <div className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-neutral-950">
          {/* সবুজ আলো (decoration) */}
          <div className="absolute -top-32 left-1/2 size-96 -translate-x-1/2 rounded-full bg-green-600/20 blur-3xl" />

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative p-8 sm:p-12"
          >
            {/* উপরের অংশ: Newsletter */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-br from-green-600 via-green-800 to-emerald-950 p-6 sm:p-8 lg:flex-row lg:items-center"
            >
              <div className="text-white">
                <h3 className="text-xl font-bold sm:text-2xl">
                  Get fresh deals in your inbox
                </h3>
                <p className="mt-1 text-sm text-white/80">
                  Subscribe and get 10% off on your first order.
                </p>
              </div>

              <form
                onSubmit={(event) => event.preventDefault()}
                className="flex w-full flex-col gap-3 sm:flex-row lg:max-w-md"
              >
                <Input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="h-11 border-white/20 bg-white/10 text-white placeholder:text-white/60"
                />
                <Button
                  type="submit"
                  className="h-11 bg-white px-5 text-neutral-900 hover:bg-neutral-100"
                >
                  Subscribe
                  <ArrowRight className="size-4" />
                </Button>
              </form>
            </motion.div>

            {/* মাঝের অংশ: Brand + Links */}
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
              {/* Brand */}
              <motion.div variants={fadeUp} className="space-y-4 lg:col-span-2">
                <Link
          href="/"
          aria-label="Green Basket home"
          className="group flex shrink-0 items-center gap-2.5"
        >
          {/* আইকন (hover করলে একটু বাঁকবে আর বড় হবে) */}
          <Image
            src="/logo-icon.png"
            alt="Green Basket"
            width={40}
            height={40}
            priority
            className="size-9 rounded-xl shadow-lg shadow-green-900/40 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-6 sm:size-10"
          />

          {/* লেখা */}
          <div className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-tight sm:text-xl">
              <span className="text-white">Green</span>{" "}
              <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">
                Basket
              </span>
            </span>

            {/* ছোট tagline (মোবাইলে লুকানো) */}
            <span className="mt-1 text-[9px] font-medium tracking-[0.3em] text-neutral-500 uppercase">
              Fresh & Organic
            </span>
          </div>
        </Link>

                <p className="max-w-xs text-sm leading-relaxed text-neutral-400">
                  Fresh, organic groceries from local farms, delivered to your
                  door every day.
                </p>

                {/* Contact */}
                <ul className="space-y-2">
                  {contacts.map((item) => (
                    <li
                      key={item.text}
                      className="flex items-center gap-2 text-sm text-neutral-400"
                    >
                      <item.icon className="size-4 shrink-0 text-green-500" />
                      {item.text}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Link Groups */}
              {linkGroups.map((group) => (
                <motion.div key={group.title} variants={fadeUp}>
                  <h4 className="text-sm font-semibold text-white">
                    {group.title}
                  </h4>

                  <ul className="mt-4 space-y-3">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm text-neutral-400 transition-colors hover:text-green-500"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* নিচের অংশ: Copyright + Social */}
            <motion.div
              variants={fadeUp}
              className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row"
            >
              <p className="text-xs text-neutral-500">
                © 2026 Green Basket. All rights reserved.
              </p>

              <div className="flex gap-2">
                {socials.map((name) => (
                  <motion.a
                    key={name}
                    href="#"
                    whileHover={{ y: -2 }}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-neutral-300 transition-colors hover:border-green-500/50 hover:bg-green-500/10 hover:text-white"
                  >
                    {name}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </footer>
    </MotionConfig>
  )
}