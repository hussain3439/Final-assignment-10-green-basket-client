"use client"

import { motion, MotionConfig, type Variants } from "framer-motion"
import { Leaf, ShieldCheck, Truck, Wallet } from "lucide-react"

/* ---------------------------------------------------------
   ১. রঙ (#350174) - style দিয়ে দেওয়া হয়েছে, তাই Tailwind এর
      উপর নির্ভর করে না, সবসময় কাজ করবে
--------------------------------------------------------- */
const BRAND = "#350174"

// সেকশনের gradient (হালকা থেকে আরও হালকা)
const sectionStyle = {
  backgroundImage: `linear-gradient(135deg, ${BRAND}4D 0%, ${BRAND}26 50%, ${BRAND}0D 100%)`,
  borderColor: `${BRAND}33`,
}

// আইকন বক্সের gradient (একটু গাঢ়)
const iconBoxStyle = {
  backgroundImage: "linear-gradient(135deg, #5b21b6 0%, #350174 50%, #1e0045 100%)",
  boxShadow: `0 10px 20px -5px ${BRAND}66`,
}

/* ---------------------------------------------------------
   ২. চারটা সুবিধার তথ্য (লেখা বদলাতে চাইলে শুধু এখানে বদলান)
--------------------------------------------------------- */
const features = [
  {
    icon: Leaf,
    title: "Fresh and Quality Products",
    description:
      "Every item is carefully picked from trusted local farms and checked for freshness before it reaches you.",
  },
  {
    icon: Wallet,
    title: "Affordable Prices",
    description:
      "Enjoy the best market prices, regular discounts and weekly offers without compromising on quality.",
  },
  {
    icon: Truck,
    title: "Fast Home Delivery",
    description:
      "Get your groceries delivered to your doorstep quickly, so you can spend your time on what matters.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment System",
    description:
      "Pay with confidence using our safe and encrypted payment methods. Your data always stays protected.",
  },
]

/* ---------------------------------------------------------
   ৩. Animation এর নিয়ম
--------------------------------------------------------- */
// কার্ডগুলো একটার পর একটা আসবে
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

// নিচ থেকে উঠে আসবে
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

/* ---------------------------------------------------------
   ৪. Why Choose Us সেকশন
--------------------------------------------------------- */
export default function WhyChooseUs() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div
          style={sectionStyle}
          className="relative mx-auto w-full max-w-7xl overflow-hidden rounded-3xl border px-6 py-14 sm:px-12"
        >
          {/* পেছনের আলো */}
          <div
            style={{ backgroundColor: `${BRAND}40` }}
            className="absolute -top-24 -right-24 size-72 rounded-full blur-3xl"
          />
          <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-green-300/20 blur-3xl" />

          {/* Heading */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="relative mx-auto max-w-2xl space-y-4 text-center"
          >
            <motion.div
              variants={fadeUp}
              style={{ color: BRAND, borderColor: `${BRAND}33` }}
              className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-1.5 text-xs font-semibold"
            >
              <Leaf className="size-3.5" />
              Why Choose Us
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold text-neutral-900 sm:text-4xl"
            >
              Why Choose{" "}
              <span className="bg-gradient-to-r from-green-600 to-emerald-400 bg-clip-text text-transparent">
                GreenBasket?
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-sm leading-relaxed text-neutral-700 sm:text-base"
            >
              We bring fresh groceries from the farm to your home, with quality,
              savings and safety in every order.
            </motion.p>
          </motion.div>

          {/* Cards */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="relative mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {features.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                className="group relative rounded-2xl border border-violet-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-900/15"
              >
                {/* বড় ফিকে নম্বর */}
                <span
                  style={{ color: `${BRAND}26` }}
                  className="absolute top-4 right-5 text-4xl font-extrabold"
                >
                  0{index + 1}
                </span>

                {/* Icon (background: #350174 gradient) */}
                <motion.div
                  style={iconBoxStyle}
                  whileHover={{ rotate: -8, scale: 1.1 }}
                  className="flex size-14 items-center justify-center rounded-2xl text-white"
                >
                  <item.icon className="size-7" />
                </motion.div>

                <h3 className="mt-5 text-lg font-semibold text-neutral-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}