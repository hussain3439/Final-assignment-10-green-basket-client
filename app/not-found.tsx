"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion, MotionConfig, type Variants } from "framer-motion"
import { ArrowLeft, Home, LayoutDashboard, ShoppingBag } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"

/* ---------------------------------------------------------
   Animation এর নিয়ম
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

export default function NotFound() {
  const router = useRouter()
  const { data: session } = useSession()
  const user = session?.user

  return (
    <MotionConfig reducedMotion="user">
      {/* পুরো পেজ জুড়ে সাদা থেকে হালকা বেগুনি (#350174 এর হালকা রূপ) gradient */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-white via-[#f6f0ff] to-[#e6d9fb] px-4 py-16">
        {/* পেছনের হালকা আলো (ধীরে নড়বে) */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-[#350174]/10 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-32 -bottom-32 size-[28rem] rounded-full bg-green-400/20 blur-3xl"
        />

        {/* ভাসমান ফল-সবজি (decoration) */}
        <motion.span
          {...float(12, 3.2)}
          className="absolute top-[12%] left-[8%] text-4xl sm:text-5xl"
        >
          🥕
        </motion.span>
        <motion.span
          {...float(14, 3.8, 0.5)}
          className="absolute top-[18%] right-[8%] text-4xl sm:text-5xl"
        >
          🍎
        </motion.span>
        <motion.span
          {...float(10, 4, 1)}
          className="absolute bottom-[14%] left-[10%] text-4xl sm:text-5xl"
        >
          🥦
        </motion.span>
        <motion.span
          {...float(12, 3.5, 1.5)}
          className="absolute right-[10%] bottom-[18%] text-4xl sm:text-5xl"
        >
          🍋
        </motion.span>

        {/* মূল লেখা */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative w-full max-w-2xl space-y-6 text-center"
        >
          {/* 4 🧺 4 */}
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-2 text-8xl font-extrabold text-[#350174] sm:gap-4 sm:text-9xl"
          >
            <span>4</span>
            <motion.span
              {...float(14, 3)}
              className="text-7xl sm:text-8xl"
              aria-hidden="true"
            >
              🧺
            </motion.span>
            <span>4</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-2xl font-bold text-neutral-900 sm:text-4xl"
          >
            Oops! This basket is{" "}
            <span className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
              empty
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto max-w-md text-sm leading-relaxed text-neutral-600 sm:text-base"
          >
            The page you are looking for does not exist or may have been moved.
            Let&apos;s get you back to fresh groceries.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/"
                className={`${buttonVariants({ size: "lg" })} h-12 bg-green-600 px-6 text-white hover:bg-green-500`}
              >
                <Home className="size-4" />
                Back to Home
              </Link>
            </motion.div>

            {/* লগইন করা থাকলে Dashboard, না থাকলে Shop */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Link
                href={user ? `/dashboard/${user.role ?? "customer"}` : "/shop"}
                className={`${buttonVariants({ size: "lg", variant: "outline" })} h-12 border-[#350174]/20 bg-white px-6 text-[#350174] hover:bg-[#350174]/5 hover:text-[#350174]`}
              >
                {user ? (
                  <LayoutDashboard className="size-4" />
                ) : (
                  <ShoppingBag className="size-4" />
                )}
                {user ? "Go to Dashboard" : "Browse Shop"}
              </Link>
            </motion.div>
          </motion.div>

          {/* আগের পেজে ফিরে যাওয়া */}
          <motion.div variants={fadeUp}>
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-[#350174]"
            >
              <ArrowLeft className="size-4" />
              Go back to previous page
            </button>
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  )
}