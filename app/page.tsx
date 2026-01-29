"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";

// Reusable animation variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay },
  }),
};

const sectionContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

// Inline SVG icons for transport / logistics
const BusIcon = () => (
  <svg
    className="h-10 w-10"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="8"
      y="10"
      width="48"
      height="32"
      rx="6"
      className="fill-slate-900 stroke-emerald-400"
      strokeWidth="2"
    />
    <rect
      x="12"
      y="14"
      width="40"
      height="16"
      rx="3"
      className="fill-slate-800 stroke-sky-300/70"
      strokeWidth="1.5"
    />
    <circle cx="18" cy="44" r="4" className="fill-slate-200" />
    <circle cx="46" cy="44" r="4" className="fill-slate-200" />
    <path
      d="M52 32H56C58.2 32 60 33.8 60 36V40"
      className="stroke-emerald-400"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const CargoIcon = () => (
  <svg
    className="h-10 w-10"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="6"
      y="22"
      width="38"
      height="22"
      rx="4"
      className="fill-slate-900 stroke-emerald-400"
      strokeWidth="2"
    />
    <rect
      x="10"
      y="26"
      width="10"
      height="14"
      className="fill-slate-800 stroke-sky-300/60"
      strokeWidth="1.5"
    />
    <rect
      x="22"
      y="26"
      width="10"
      height="14"
      className="fill-slate-800 stroke-sky-300/60"
      strokeWidth="1.5"
    />
    <rect
      x="34"
      y="26"
      width="10"
      height="14"
      className="fill-slate-800 stroke-sky-300/60"
      strokeWidth="1.5"
    />
    <path
      d="M44 28L54 28L60 36V44H52"
      className="stroke-emerald-400"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="18" cy="46" r="4" className="fill-slate-200" />
    <circle cx="48" cy="46" r="4" className="fill-slate-200" />
  </svg>
);

const FleetIcon = () => (
  <svg
    className="h-10 w-10"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      x="6"
      y="18"
      width="20"
      height="16"
      rx="3"
      className="fill-slate-900 stroke-emerald-400"
      strokeWidth="2"
    />
    <rect
      x="22"
      y="22"
      width="20"
      height="16"
      rx="3"
      className="fill-slate-900 stroke-emerald-300/80"
      strokeWidth="2"
    />
    <rect
      x="38"
      y="26"
      width="20"
      height="16"
      rx="3"
      className="fill-slate-900 stroke-emerald-200/80"
      strokeWidth="2"
    />
    <circle cx="14" cy="38" r="3" className="fill-slate-200" />
    <circle cx="30" cy="42" r="3" className="fill-slate-200" />
    <circle cx="50" cy="46" r="3" className="fill-slate-200" />
  </svg>
);

const OnDemandIcon = () => (
  <svg
    className="h-10 w-10"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="32"
      cy="32"
      r="18"
      className="stroke-emerald-400"
      strokeWidth="2"
    />
    <path
      d="M32 18V32L40 36"
      className="stroke-sky-300"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14 32C14 22.6 21.6 15 31 15C38.8 15 45.4 19.7 47.8 26.7"
      className="stroke-emerald-500"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const TrackingIcon = () => (
  <svg
    className="h-8 w-8"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24 6C17.9 6 13 10.9 13 17C13 25 24 38 24 38C24 38 35 25 35 17C35 10.9 30.1 6 24 6Z"
      className="stroke-emerald-400 fill-slate-900"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="17" r="4" className="fill-sky-300" />
  </svg>
);

const DriverIcon = () => (
  <svg
    className="h-8 w-8"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="24"
      cy="14"
      r="6"
      className="fill-slate-800 stroke-emerald-400"
      strokeWidth="2"
    />
    <path
      d="M14 34C15.5 29 19.3 26 24 26C28.7 26 32.5 29 34 34"
      className="stroke-emerald-400"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <rect
      x="10"
      y="32"
      width="28"
      height="8"
      rx="3"
      className="fill-slate-900"
    />
  </svg>
);

const ShieldIcon = () => (
  <svg
    className="h-8 w-8"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24 6L13 10V22C13 29.2 17.8 35.8 24 38C30.2 35.8 35 29.2 35 22V10L24 6Z"
      className="stroke-emerald-400 fill-slate-900"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19 23L22 26L29 19"
      className="stroke-sky-300"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SupportIcon = () => (
  <svg
    className="h-8 w-8"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="24"
      cy="24"
      r="16"
      className="stroke-emerald-400"
      strokeWidth="2"
    />
    <path
      d="M14 24H11C10 24 9 25 9 26V30C9 31 10 32 11 32H15"
      className="stroke-sky-300"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M34 24H37C38 24 39 25 39 26V30C39 31 38 32 37 32H33"
      className="stroke-sky-300"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <circle cx="24" cy="24" r="4" className="fill-slate-800" />
  </svg>
);

// Small counter hook for stats
function useAnimatedCounter(target: number, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frame: number;
    const start = performance.now();

    const loop = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) {
        frame = requestAnimationFrame(loop);
      }
    };

    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

// Hero background SVG
const HeroBackground = () => (
  <motion.svg
    className="pointer-events-none absolute inset-0 h-full w-full"
    viewBox="0 0 1440 900"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="gize-orbit" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#22c55e" stopOpacity="0.16" />
        <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#f97316" stopOpacity="0.16" />
      </linearGradient>
    </defs>
    <motion.circle
      cx="200"
      cy="120"
      r="220"
      fill="url(#gize-orbit)"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    />
    <motion.circle
      cx="1240"
      cy="260"
      r="260"
      fill="url(#gize-orbit)"
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 0.9, x: 0 }}
      transition={{ duration: 1, delay: 0.2 }}
    />
    <motion.path
      d="M0 520C240 420 420 420 720 520C1020 620 1200 620 1440 520"
      stroke="url(#gize-orbit)"
      strokeWidth="2"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1.8, ease: "easeInOut", delay: 0.4 }}
    />
  </motion.svg>
);

// Hero section
const HeroSection = () => (
  <section
    id="hero"
    className="relative overflow-hidden pt-32 pb-20 sm:pt-32 sm:pb-28"
  >
    <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950" />
    <HeroBackground />

    <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8">
      {/* Left copy */}
      <motion.div
        className="max-w-xl"
        initial="hidden"
        animate="visible"
        variants={sectionContainer}
      >
        <motion.div
          variants={fadeInUp}
          custom={0}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Real-time, reliable mobility & logistics
        </motion.div>

        <motion.h1
          variants={fadeInUp}
          custom={0.1}
          className="mt-6 text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl md:text-6xl lg:text-6xl"
        >
          Moving People &amp; Goods,
          <span className="block bg-gradient-to-r from-emerald-400 via-sky-300 to-orange-300 bg-clip-text text-transparent">
            Seamlessly.
          </span>
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          custom={0.2}
          className="mt-5 max-w-xl text-base text-slate-300 sm:text-lg"
        >
          GizeTransit orchestrates modern transit, cargo, and on-demand
          mobility—connecting cities, fleets, and people with real-time
          tracking, predictive ETAs, and 24/7 operations support.
        </motion.p>

        <motion.div
          variants={fadeInUp}
          custom={0.3}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03, boxShadow: "0 18px 45px rgba(16, 185, 129, 0.35)" }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition-colors hover:bg-emerald-400"
          >
            Get a quote
          </motion.a>
          <motion.a
            href="#services"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 px-6 py-3 text-sm font-medium text-slate-100 hover:border-emerald-400/80 hover:text-emerald-300"
          >
            Our services
          </motion.a>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          custom={0.4}
          className="mt-8 flex flex-wrap items-center gap-6 text-xs text-slate-400"
        >
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>99% on-time performance</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            <span>Encrypted, secure logistics</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Right: animated “network” card */}
      <motion.div
        className="relative flex-1"
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
      >
        <div className="relative mx-auto max-w-md rounded-3xl border border-slate-800 bg-slate-900/60 p-5 shadow-[0_24px_80px_rgba(15,23,42,0.9)] backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
                Network status
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-50">
                14 active corridors
              </p>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Live
            </div>
          </div>

          {/* Mini map-style illustration */}
          <div className="mt-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-4">
            <div className="relative h-40 overflow-hidden rounded-xl border border-slate-800/80">
              <motion.div
                className="absolute inset-0"
                animate={{ x: ["0%", "-4%", "0%"] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg
                  className="h-full w-full"
                  viewBox="0 0 320 180"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g stroke="#1f2937" strokeWidth="1">
                    <path d="M0 40H320" />
                    <path d="M0 80H320" />
                    <path d="M0 120H320" />
                    <path d="M0 160H320" />
                    <path d="M40 0V180" />
                    <path d="M80 0V180" />
                    <path d="M120 0V180" />
                    <path d="M160 0V180" />
                    <path d="M200 0V180" />
                    <path d="M240 0V180" />
                    <path d="M280 0V180" />
                  </g>
                  <motion.path
                    d="M20 150C70 130 90 80 150 70C210 60 240 90 300 70"
                    stroke="url(#route)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                  />
                  <defs>
                    <linearGradient id="route" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#22c55e" />
                      <stop offset="50%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#f97316" />
                    </linearGradient>
                  </defs>
                </svg>
              </motion.div>

              {/* Animated vehicle markers */}
              <motion.div
                className="absolute left-8 top-16 h-3 w-5 rounded-sm bg-emerald-400/90 shadow-md shadow-emerald-500/30"
                animate={{ x: [0, 200], y: [0, -12, 0] }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute left-40 top-32 h-3 w-5 rounded-sm bg-sky-400/90 shadow-md shadow-sky-500/40"
                animate={{ x: [0, 120], y: [0, -16, 0] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-[10px] text-slate-300">
            <div>
              <p className="font-semibold text-slate-100">4.8 min</p>
              <p className="text-slate-400">avg. ETA variance</p>
            </div>
            <div>
              <p className="font-semibold text-slate-100">+5,000</p>
              <p className="text-slate-400">daily passengers</p>
            </div>
            <div>
              <p className="font-semibold text-slate-100">ISO 27001</p>
              <p className="text-slate-400">data security</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

// Trusted-by / stats
const StatsSection = () => {
  const routes = useAnimatedCounter(10);
  const deliveries = useAnimatedCounter(5000);
  const onTime = useAnimatedCounter(99);

  return (
    <section className="bg-slate-950 py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <motion.div
          className="space-y-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionContainer}
        >
          <motion.p
            variants={fadeInUp}
            className="text-xs font-medium uppercase tracking-[0.22em] text-slate-500"
          >
            Trusted by operators & shippers
          </motion.p>
          <motion.p
            variants={fadeInUp}
            custom={0.1}
            className="max-w-md text-sm text-slate-300"
          >
            Local transit agencies, logistics teams, and corporate fleets use
            GizeTransit to keep their cities and supply chains moving.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid flex-1 grid-cols-3 gap-6 text-center text-slate-100 sm:text-left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionContainer}
        >
          <motion.div variants={fadeInUp} custom={0}>
            <p className="text-3xl font-semibold sm:text-4xl">
              {routes}
              <span className="text-emerald-400">+</span>
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              Active routes
            </p>
          </motion.div>
          <motion.div variants={fadeInUp} custom={0.1}>
            <p className="text-3xl font-semibold sm:text-4xl">
              {deliveries.toLocaleString()}
              <span className="text-emerald-400">+</span>
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              Deliveries completed
            </p>
          </motion.div>
          <motion.div variants={fadeInUp} custom={0.2}>
            <p className="text-3xl font-semibold sm:text-4xl">
              {onTime}
              <span className="text-emerald-400">%</span>
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              On-time rate
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Addis Ababa operations highlight
const AddisOperationsSection = () => (
  <section className="bg-slate-950 border-t border-slate-900 py-16 sm:py-20">
    <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8">
      <motion.div
        className="flex-1 space-y-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={sectionContainer}
      >
        <motion.p
          variants={fadeInUp}
          className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-400"
        >
          Addis Ababa Network
        </motion.p>
        <motion.h2
          variants={fadeInUp}
          custom={0.1}
          className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl"
        >
          Moving people & freight across Addis Ababa.
        </motion.h2>
        <motion.p
          variants={fadeInUp}
          custom={0.2}
          className="max-w-xl text-sm text-slate-300 sm:text-base"
        >
          From Bole and Kazanchis to Piassa and Akaki, GizeTransit coordinates
          high-frequency routes, last‑mile cargo, and on‑demand shuttles across
          Addis Ababa&apos;s busiest corridors.
        </motion.p>
        <motion.div
          variants={fadeInUp}
          custom={0.3}
          className="grid gap-4 text-sm text-slate-200 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Urban routes
            </p>
            <p className="mt-1 font-semibold">20+ daily city loops</p>
            <p className="mt-1 text-xs text-slate-400">
              Bole ⇄ Piassa ⇄ Mexico ⇄ Sarbet
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Cargo hubs
            </p>
            <p className="mt-1 font-semibold">ICT & industrial parks</p>
            <p className="mt-1 text-xs text-slate-400">
              Bole Lemi, Kilinto, Akaki Kaliti
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Reliability
            </p>
            <p className="mt-1 font-semibold">98.7% on‑time in Addis</p>
            <p className="mt-1 text-xs text-slate-400">
              Optimised for traffic & weather
            </p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="flex-1"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-[0_24px_80px_rgba(15,23,42,0.9)]">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/15 via-sky-500/10 to-orange-400/10" />
          <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
            alt="Addis Ababa skyline and roads at dusk"
            className="h-72 w-full object-cover sm:h-80 lg:h-96"
            loading="lazy"
          />
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-950/80 px-4 py-3 text-xs text-slate-200 backdrop-blur">
            <div>
              <p className="font-semibold text-slate-50">
                Live Addis Control Center
              </p>
              <p className="text-[11px] text-slate-400">
                Monitoring buses, vans & trucks in real time.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <p className="text-[11px] text-emerald-300">All corridors online</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

// Services
const ServicesSection = () => {
  const services = [
    {
      icon: <BusIcon />,
      title: "Passenger Transport",
      description:
        "City and intercity routes, shuttles, and employee transport with dynamic routing and live capacity.",
      badge: "Mobility",
    },
    {
      icon: <CargoIcon />,
      title: "Cargo & Logistics",
      description:
        "Parcel, pallet, and container moves with end-to-end visibility and exception alerts.",
      badge: "Last-mile & line-haul",
    },
    {
      icon: <FleetIcon />,
      title: "Fleet Management",
      description:
        "Unified command center for mixed fleets—maintenance, telematics, fuel, and driver performance.",
      badge: "Fleet OS",
    },
    {
      icon: <OnDemandIcon />,
      title: "On-Demand Transit",
      description:
        "App-powered, shared rides and microtransit that match demand in real time, not fixed timetables.",
      badge: "Adaptive service",
    },
  ];

  return (
    <section
      id="services"
      className="bg-slate-950 py-20 sm:py-24 lg:py-28 border-t border-slate-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-400"
          >
            Services
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            custom={0.1}
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl"
          >
            One platform for all your movement.
          </motion.h2>
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            custom={0.2}
            className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base"
          >
            Mix and match passenger, freight, and on-demand services while
            keeping a single view of routes, assets, and SLAs.
          </motion.p>
        </div>

        <motion.div
          className="mt-10 grid gap-6 md:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionContainer}
        >
          {services.map((service, idx) => (
            <motion.article
              key={service.title}
              className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-[0_18px_40px_rgba(15,23,42,0.75)]"
              variants={scaleIn}
              whileHover={{
                y: -4,
                boxShadow: "0 22px 50px rgba(15,23,42,0.95)",
              }}
            >
              <div className="flex items-start gap-4">
                <div className="flex flex-col gap-3">
                  <div className="rounded-xl bg-slate-950/80 p-2.5 text-emerald-300 shadow-inner shadow-emerald-500/20">
                    {service.icon}
                  </div>
                  <div className="relative h-20 w-28 overflow-hidden rounded-lg border border-slate-800/80 sm:h-24 sm:w-32">
                    <img
                      src={
                        idx === 0
                          ? "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80"
                          : idx === 1
                          ? "https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=600&q=80"
                          : idx === 2
                          ? "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
                          : "https://images.unsplash.com/photo-1580674280375-c10aeeb185d2?auto=format&fit=crop&w=600&q=80"
                      }
                      alt={`${service.title} in Addis Ababa`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div>
                  <p className="inline-flex items-center rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-emerald-300">
                    {service.badge}
                  </p>
                  <h3 className="mt-3 text-base font-semibold text-slate-50 sm:text-lg">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">
                    {service.description}
                  </p>
                </div>
              </div>
              <motion.div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-emerald-500/10 via-transparent"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
              />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// How it works
const HowItWorksSection = () => {
  const steps = [
    {
      label: "Book",
      title: "Plan & allocate",
      description:
        "Create bookings via API or dashboard, choose service level, and auto-assign optimal vehicles.",
    },
    {
      label: "Track",
      title: "See everything live",
      description:
        "Follow vehicles, stops, and shipments on a live map with predictive ETAs and delay alerts.",
    },
    {
      label: "Deliver",
      title: "Close the loop",
      description:
        "Capture proofs, ratings, and incident logs to continuously improve reliability and experience.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="bg-slate-950 py-20 sm:py-24 lg:py-28 border-t border-slate-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-400"
          >
            How it works
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            custom={0.1}
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl"
          >
            From request to arrival in three simple steps.
          </motion.h2>
        </div>

        <motion.ol
          className="mt-10 grid gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionContainer}
        >
          {steps.map((step, index) => (
            <motion.li
              key={step.label}
              className="relative rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5"
              variants={fadeInUp}
              custom={index * 0.1}
            >
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="pointer-events-none absolute right-[-2.5rem] top-1/2 hidden h-px w-10 bg-gradient-to-r from-emerald-400/70 to-transparent md:block" />
              )}

              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-semibold text-emerald-300">
                  {index + 1}
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-300">
                  {step.label}
                </p>
              </div>
              <h3 className="mt-3 text-base font-semibold text-slate-50 sm:text-lg">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-slate-300">{step.description}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
};

// Why choose GizeTransit
const WhyChooseSection = () => {
  const features = [
    {
      icon: <TrackingIcon />,
      title: "Real-time tracking",
      description:
        "Live GPS, ETAs, and dwell times across all routes and shipments—from control room to customer.",
    },
    {
      icon: <DriverIcon />,
      title: "Professional drivers",
      description:
        "Certified, trained operators with safety scoring, fatigue monitoring, and route familiarity.",
    },
    {
      icon: <ShieldIcon />,
      title: "Secure logistics",
      description:
        "Tamper-aware workflows, secure depots, and full audit trails keep cargo and passengers safe.",
    },
    {
      icon: <SupportIcon />,
      title: "24/7 support",
      description:
        "Operations specialists and support teams available around the clock, every day of the year.",
    },
  ];

  return (
    <section
      id="why"
      className="bg-slate-950 py-20 sm:py-24 lg:py-28 border-t border-slate-900"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] lg:items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={sectionContainer}
          >
            <motion.p
              variants={fadeInUp}
              className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-400"
            >
              Why GizeTransit
            </motion.p>
            <motion.h2
              variants={fadeInUp}
              custom={0.1}
              className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl"
            >
              Built for reliability, shaped by operators.
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              custom={0.2}
              className="mt-3 max-w-xl text-sm text-slate-300 sm:text-base"
            >
              Every decision in the GizeTransit platform—from the routing
              engine to our mobile apps—is co-designed with transit agencies,
              shippers, and fleet managers on the ground.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid gap-5 sm:grid-cols-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={sectionContainer}
          >
            {features.map((feature, idx) => (
              <motion.article
                key={feature.title}
                className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5"
                variants={fadeInUp}
                custom={idx * 0.1}
                whileHover={{
                  y: -3,
                  borderColor: "rgba(52,211,153,0.75)",
                  boxShadow: "0 16px 40px rgba(15,23,42,0.95)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-slate-950/90 p-2 text-emerald-300 shadow-inner shadow-emerald-500/20">
                    {feature.icon}
                  </div>
                  <h3 className="text-sm font-semibold text-slate-50 sm:text-base">
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-slate-300">
                  {feature.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Testimonials with auto-slider
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Ama Ndlovu",
      role: "Head of Operations, MetroLine",
      text: "“We consolidated three fragmented tools into GizeTransit. On‑time departures are up and dispatch calls are down 40%.”",
    },
    {
      name: "Luis Fernández",
      role: "Logistics Director, Verde Supply",
      text: "“Live shipment visibility means fewer ‘where is my order?’ emails and a tighter SLA with our customers.”",
    },
    {
      name: "Sarah Chen",
      role: "Fleet Manager, UrbanMove",
      text: "“Drivers actually like the new apps. Routes are clearer, and support can step in before issues escalate.”",
    },
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % testimonials.length),
      6500,
    );
    return () => clearInterval(id);
  }, [testimonials.length]);

  return (
    <section
      id="testimonials"
      className="bg-slate-950 py-20 sm:py-24 lg:py-28 border-t border-slate-900"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-3xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionContainer}
        >
          <motion.p
            variants={fadeInUp}
            className="text-xs font-medium uppercase tracking-[0.26em] text-emerald-400"
          >
            Testimonials
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            custom={0.1}
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl"
          >
            Teams that move cities move with GizeTransit.
          </motion.h2>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-900/70 p-0 sm:p-0"
          >
            <div className="grid h-full grid-cols-1 overflow-hidden sm:grid-cols-[1.1fr_minmax(0,1fr)]">
              <div className="relative h-40 sm:h-full">
                <img
                  src={
                    index === 0
                      ? "https://images.unsplash.com/photo-1501700493788-fa1a5a6b9c01?auto=format&fit=crop&w=900&q=80"
                      : index === 1
                      ? "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?auto=format&fit=crop&w=900&q=80"
                      : "https://images.unsplash.com/photo-1581092334651-ddf26d9c4314?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Passengers and logistics operations in Addis Ababa"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-slate-900/80 via-slate-900/40 to-transparent" />
              </div>

              <div className="relative flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
                    {testimonials[index].text}
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <p className="text-sm font-semibold text-slate-50">
                    {testimonials[index].name}
                  </p>
                  <p className="text-xs text-slate-400">
                    {testimonials[index].role}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm text-slate-300">
              Real‑world operations are messy. Our job is to bring clarity—not
              another dashboard to stare at. With GizeTransit, everyone shares
              the same live picture, from depot to dispatcher to rider.
            </p>
            <div className="flex items-center gap-3">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  aria-label={`View testimonial from ${t.name}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 flex-1 rounded-full transition-all ${
                    i === index
                      ? "bg-emerald-400"
                      : "bg-slate-700 hover:bg-slate-600"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Final call-to-action
const CallToActionSection = () => (
  <section
    id="contact"
    className="relative overflow-hidden bg-gradient-to-br from-emerald-500 via-emerald-600 to-sky-500 py-18 sm:py-20 lg:py-24"
  >
    <div className="absolute inset-0 opacity-25 mix-blend-soft-light">
      <div className="mx-auto h-full max-w-6xl bg-[radial-gradient(circle_at_top,white,transparent_60%)]" />
    </div>
    <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="text-balance text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl"
      >
        Ready to move what matters?
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-3 text-sm text-emerald-950/80 sm:text-base"
      >
        Share your routes, volumes, and service levels—our team will return a
        tailored transit & logistics plan within one business day.
      </motion.p>

      <motion.form
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mx-auto mt-8 grid max-w-3xl gap-4 text-left sm:grid-cols-2"
      >
        <div className="sm:col-span-1">
          <label className="text-xs font-medium text-emerald-950">
            Company name
          </label>
          <input
            type="text"
            className="mt-1 w-full rounded-xl border border-emerald-300/70 bg-emerald-50/80 px-3 py-2 text-sm text-emerald-950 placeholder:text-emerald-900/40 focus:border-emerald-700 focus:outline-none focus:ring-1 focus:ring-emerald-700"
            placeholder="Gize City Transit"
          />
        </div>
        <div className="sm:col-span-1">
          <label className="text-xs font-medium text-emerald-950">
            Work email
          </label>
          <input
            type="email"
            className="mt-1 w-full rounded-xl border border-emerald-300/70 bg-emerald-50/80 px-3 py-2 text-sm text-emerald-950 placeholder:text-emerald-900/40 focus:border-emerald-700 focus:outline-none focus:ring-1 focus:ring-emerald-700"
            placeholder="you@company.com"
          />
        </div>
        <div className="sm:col-span-1">
          <label className="text-xs font-medium text-emerald-950">
            Primary use case
          </label>
          <select
            className="mt-1 w-full rounded-xl border border-emerald-300/70 bg-emerald-50/80 px-3 py-2 text-sm text-emerald-950 focus:border-emerald-700 focus:outline-none focus:ring-1 focus:ring-emerald-700"
            defaultValue="transit"
          >
            <option value="transit">Public / employee transit</option>
            <option value="logistics">Cargo & logistics</option>
            <option value="fleet">Fleet management</option>
            <option value="ondemand">On-demand / microtransit</option>
          </select>
        </div>
        <div className="sm:col-span-1">
          <label className="text-xs font-medium text-emerald-950">
            Approx. daily volume
          </label>
          <input
            type="text"
            className="mt-1 w-full rounded-xl border border-emerald-300/70 bg-emerald-50/80 px-3 py-2 text-sm text-emerald-950 placeholder:text-emerald-900/40 focus:border-emerald-700 focus:outline-none focus:ring-1 focus:ring-emerald-700"
            placeholder="e.g. 2,000 passengers or 800 shipments"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-medium text-emerald-950">
            Notes (optional)
          </label>
          <textarea
            rows={3}
            className="mt-1 w-full rounded-xl border border-emerald-300/70 bg-emerald-50/80 px-3 py-2 text-sm text-emerald-950 placeholder:text-emerald-900/40 focus:border-emerald-700 focus:outline-none focus:ring-1 focus:ring-emerald-700"
            placeholder="Share routes, depots, or regions you operate in."
          />
        </div>
        <div className="sm:col-span-2 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full bg-emerald-900 px-7 py-2.5 text-sm font-semibold text-emerald-50 shadow-lg shadow-emerald-900/40"
          >
            Request custom quote
          </motion.button>
          <p className="text-[11px] text-emerald-950/80">
            We&apos;ll get back within 1 business day. No spam—ever.
          </p>
        </div>
      </motion.form>
    </div>
  </section>
);

// Main page composition
export default function Home() {
  return (
    <div className="bg-slate-950 text-slate-50">
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <AddisOperationsSection />
      <HowItWorksSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <CallToActionSection />
    </div>
  );
}
