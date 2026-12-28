"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp } from "@/utils/animations";

export function MissionBanner() {
  return (
    <section className="bg-primary py-16 text-white md:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-heading text-2xl font-bold leading-snug md:text-3xl lg:text-4xl"
        >
          Our mission is to empower people to change their lives for the
          better.
        </motion.h2>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-8"
        >
          <Button
            asChild
            size="lg"
            variant="cta"
            className="group"
          >
            <Link href="/why-therapy">
              Know About Therapy
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
