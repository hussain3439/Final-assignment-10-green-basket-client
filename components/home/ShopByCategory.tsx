"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Carrot,
  Apple,
  Milk,
  Fish,
  Beef,
  Wheat,
  Cookie,
  Coffee,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

// 1. Category data (add, remove or edit items here)
type Category = {
  name: string;
  slug: string;
  items: string;
  icon: LucideIcon;
  bg: string; // background color behind the icon
  text: string; // icon color
};

const categories: Category[] = [
  { name: "Vegetables", slug: "vegetables", items: "120+ items", icon: Carrot, bg: "bg-orange-100", text: "text-orange-600" },
  { name: "Fruits", slug: "fruits", items: "80+ items", icon: Apple, bg: "bg-red-100", text: "text-red-600" },
  { name: "Dairy & Eggs", slug: "dairy-eggs", items: "40+ items", icon: Milk, bg: "bg-sky-100", text: "text-sky-600" },
  { name: "Fish", slug: "fish", items: "60+ items", icon: Fish, bg: "bg-blue-100", text: "text-blue-600" },
  { name: "Meat", slug: "meat", items: "30+ items", icon: Beef, bg: "bg-rose-100", text: "text-rose-600" },
  { name: "Rice & Lentils", slug: "grains", items: "70+ items", icon: Wheat, bg: "bg-amber-100", text: "text-amber-600" },
  { name: "Snacks", slug: "snacks", items: "90+ items", icon: Cookie, bg: "bg-yellow-100", text: "text-yellow-600" },
  { name: "Beverages", slug: "drinks", items: "50+ items", icon: Coffee, bg: "bg-emerald-100", text: "text-emerald-600" },
];

// 2. Animation settings
// container: makes the cards appear one after another (stagger)
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

// item: each card fades in while moving up
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ShopByCategory() {
  return (
    <section className="bg-gradient-to-b from-white to-green-50/60 pb-16 md:pb-20">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left"
        >
          <div>
            <span className="inline-block rounded-full bg-green-100 px-4 py-1 text-sm font-medium text-green-700">
              Categories
            </span>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Shop by Category
            </h2>
            <p className="mt-2 text-gray-500">
              Find your favorite fresh products in one click
            </p>
          </div>

          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 font-medium text-green-700 hover:text-green-800"
          >
            View all
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Category grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.slug}
                variants={item}
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href={`/shop?category=${cat.slug}`}
                  className="group flex flex-col items-center rounded-3xl border border-green-100 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-xl hover:shadow-green-200/50"
                >
                  {/* Icon: rotates and grows a little on hover */}
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className={`flex h-20 w-20 items-center justify-center rounded-2xl ${cat.bg}`}
                  >
                    <Icon className={`h-10 w-10 ${cat.text}`} />
                  </motion.div>

                  <h3 className="mt-4 text-lg font-semibold text-gray-900">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{cat.items}</p>

                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-green-600 opacity-0 transition-opacity group-hover:opacity-100">
                    Shop now <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}