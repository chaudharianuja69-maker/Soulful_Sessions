"use client";

import { motion } from "framer-motion";
import { BookOpen, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTASection } from "@/components/shared/CTASection";
import { Timeline } from "@/components/shared/Timeline";
import { approachSteps, practice } from "@/lib/data/site-data";
import { fadeUp, staggerContainer } from "@/utils/animations";

export default function AboutPageClient() {
  return (
    <div className="pt-24">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-section-bg to-accent/10 px-4 py-20 text-center md:px-8 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl"
        >
          <span className="text-sm font-medium text-accent">About Us</span>
          <h1 className="mt-2 font-heading text-4xl font-bold text-dark-text md:text-5xl lg:text-6xl">
            {practice.name}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-text">
            {practice.shortBio}
          </p>
        </motion.div>
      </section>

      <section className="section-padding bg-background">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="Who We Are" centered={false} />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="prose prose-lg max-w-none text-gray-text"
          >
            {practice.fullBio.split("\n\n").map((paragraph, i) => (
              <p key={i} className="mb-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading title="Our Purpose" />
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4 leading-relaxed text-gray-text"
          >
            <blockquote className="font-heading text-xl italic text-primary md:text-2xl">
              &ldquo;What mental health needs is more sunlight, more candor, and
              more unashamed conversation.&rdquo;
            </blockquote>
          </motion.div>

          <div className="mt-16">
            <SectionHeading title="Our Mission" />
          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4 leading-relaxed text-gray-text"
          >
            <p>
              Our mission is to empower you to live your best life by making
              quality therapy accessible to you at affordable plans.
            </p>
            <p>
              Your well-being is our priority, and we&apos;re here to support you
              every step of the way on your mental health journey.
            </p>
            <p>
              Every therapy plan uses evidence-based methods such as CBT and
              REBT, with your progress reviewed regularly so improvement is real
              and measurable.
            </p>
          </motion.div>
        </div>
      </section>

      <Timeline
        steps={approachSteps}
        eyebrow="Personalised Treatment Planning"
        title="Our Therapeutic Approach"
        subtitle="Every person is different, so every plan is too. This is how your therapist builds your plan and keeps it working for you."
      />

      <section className="section-padding bg-background">
        <div className="mx-auto max-w-3xl">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="glass-card p-8 text-center md:p-12"
          >
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BookOpen className="h-6 w-6" />
            </div>
            <h3 className="font-heading text-2xl font-semibold text-dark-text">
              Therapeutic Philosophy
            </h3>
            <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-text">
              {practice.philosophy}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-section-bg">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Approach"
            title="What Guides Our Practice"
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {practice.qualifications.map((q) => (
              <motion.div
                key={q}
                variants={fadeUp}
                className="flex items-start gap-4 rounded-2xl border border-primary/10 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/50 text-primary">
                  <Sparkles className="h-5 w-5" />
                </div>
                <p className="text-gray-text">{q}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
