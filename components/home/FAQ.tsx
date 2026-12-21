"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HelpCircle,
  Truck,
  Leaf,
  CreditCard,
  ShoppingBasket,
  RefreshCcw,
  MapPin,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// 1. FAQ data (edit questions and answers here)
type Faq = {
  question: string;
  answer: string;
  icon: LucideIcon;
};

const faqs: Faq[] = [
  {
    question: "How long does delivery take?",
    answer:
      "Orders placed before 12 PM are delivered the same day. Orders placed after that arrive the next morning.",
    icon: Truck,
  },
  {
    question: "How fresh are your vegetables and fruits?",
    answer:
      "We source from local farms every morning and pack your order right before delivery, so everything reaches you fresh.",
    icon: Leaf,
  },
  {
    question: "Which payment methods do you accept?",
    answer:
      "You can pay with cash on delivery, bKash, Nagad, or a debit/credit card at checkout.",
    icon: CreditCard,
  },
  {
    question: "Is there a minimum order amount?",
    answer:
      "No. You can order any amount, but orders above a set amount get free delivery.",
    icon: ShoppingBasket,
  },
  {
    question: "What if I receive a damaged or wrong item?",
    answer:
      "Tell us within 24 hours of delivery and we will replace the item or refund you, no questions asked.",
    icon: RefreshCcw,
  },
  {
    question: "Can I track my order?",
    answer:
      "Yes. After you place an order, open the Orders page in your account to see the live status of your delivery.",
    icon: MapPin,
  },
];

// 2. Animation settings
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function FAQ() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-green-50/60 to-white py-16 md:py-24">
      {/* Soft decorative blur in the background */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-green-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-5 lg:gap-16">
        {/* LEFT SIDE: heading + support card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <div className="lg:sticky lg:top-28">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">
              <HelpCircle className="h-7 w-7 text-green-600" />
            </div>

            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-gray-500">
              Everything you need to know before placing your first order.
            </p>

            {/* Support card */}
            <div className="mt-8 rounded-3xl bg-green-600 p-6 text-white shadow-lg shadow-green-200">
              <MessageCircle className="h-8 w-8" />
              <h3 className="mt-3 text-xl font-semibold">
                Still have questions?
              </h3>
              <p className="mt-1 text-sm text-green-50">
                Our support team replies within a few minutes.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-semibold text-green-700 transition-transform hover:scale-105"
              >
                Contact support
              </Link>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE: accordion */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="lg:col-span-3"
        >
          {/* No "type" or "collapsible" props here: this accordion is built on Base UI.
              It is single-open by default and can always be closed again.
              defaultValue takes an array, so the first question starts open. */}
          <Accordion defaultValue={["item-0"]} className="gap-3">
            {faqs.map((faq, index) => {
              const Icon = faq.icon;
              return (
                <motion.div key={faq.question} variants={item}>
                  <AccordionItem
                    value={`item-${index}`}
                    className="rounded-2xl border border-gray-200 bg-white px-5 shadow-sm transition-all data-[open]:border-green-300 data-[open]:bg-green-50/60 data-[open]:shadow-md"
                  >
                    <AccordionTrigger className="py-5 text-left text-base font-semibold text-gray-900 hover:no-underline md:text-lg">
                      <span className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100">
                          <Icon className="h-5 w-5 text-green-600" />
                        </span>
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 pl-[52px] text-gray-600">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              );
            })}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}