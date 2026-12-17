import React, { useEffect, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  Droplets,
  FileSearch,
  FlaskConical,
  Headphones,
  HeartPulse,
  Hospital,
  Languages,
  Layers,
  MessageSquareMore,
  Mic,
  Package,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserCheck,
  Users,
} from "lucide-react";

import RooksHmsNavbar from "../../components/layout/RooksHmsNavbar";
import Footer from "../../components/layout/Footer";

import heroMockup from "../../assets/mobile_apps_asstes/HMS/123.png";
import hospitalSupportImg from "../../assets/work/hospital_hms_support_1773896875537.png";
import hmsTeamImg from "../../assets/work/hmsImg.jpg";
import whyChooseImg from "../../assets/mobile_apps_asstes/HMS/Why Choose Rooks HMS.png";
import hmsLogo from "../../assets/mobile_apps_asstes/HMS/HMS app  logo-01.svg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] },
  },
};

const fadeInScale = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const managementPillars = [
  {
    title: "Patient Services",
    icon: Users,
    color: "from-sky-500 to-cyan-500",
    gradient: "bg-gradient-to-br from-sky-500/20 to-cyan-500/10",
    items: ["Registration", "Appointments", "Outpatient queues", "Follow-ups"],
  },
  {
    title: "Hospital Operations",
    icon: Building2,
    color: "from-blue-500 to-sky-500",
    gradient: "bg-gradient-to-br from-blue-500/20 to-sky-500/10",
    items: ["Diagnostics", "Pharmacy", "Billing", "Branch reporting"],
  },
  {
    title: "Clinical Care",
    icon: Stethoscope,
    color: "from-teal-500 to-emerald-500",
    gradient: "bg-gradient-to-br from-teal-500/20 to-emerald-500/10",
    items: ["Consultations", "Nursing care", "Admissions", "Discharge"],
  },
];

const aiCapabilities = [
  {
    title: "AI-Driven Doctor Voice Assistance",
    icon: Mic,
    badge: "Voice AI",
    color: "from-[#0284C7] to-[#38BDF8]",
    gradient: "bg-gradient-to-br from-sky-500/20 to-blue-500/15",
  },
  {
    title: "Real-Time Multilingual Communication",
    icon: Languages,
    badge: "Multilingual",
    color: "from-[#0D9488] to-[#2DD4BF]",
    gradient: "bg-gradient-to-br from-teal-500/20 to-cyan-500/15",
  },
  {
    title: "Advanced Clinical Decision Support",
    icon: Brain,
    badge: "Clinical AI",
    color: "from-[#0369A1] to-[#0EA5E9]",
    gradient: "bg-gradient-to-br from-blue-500/20 to-cyan-500/15",
  },
  {
    title: "Intelligent Medical Report Analysis",
    icon: FileSearch,
    badge: "Smart Diagnostics",
    color: "from-[#0284C7] to-[#14B8A6]",
    gradient: "bg-gradient-to-br from-cyan-500/20 to-teal-500/15",
  },
];

const applicationFeatures = [
  {
    title: "Speech-to-Text Prescriptions",
    description:
      "Doctors dictate prescription details during consultation. Rooks HMS converts their speech into written text.",
    icon: Mic,
    color: "from-[#0284C7] to-[#0EA5E9]",
    gradient: "bg-gradient-to-br from-sky-500/20 to-blue-500/15",
  },
  {
    title: "Appointments & Outpatient Care",
    description:
      "Register patients, book appointments, manage consultation queues, and schedule follow-ups.",
    icon: CalendarCheck,
    color: "from-[#0D9488] to-[#14B8A6]",
    gradient: "bg-gradient-to-br from-teal-500/20 to-cyan-500/15",
  },
  {
    title: "Clinical & Nursing Care",
    description:
      "Record consultations, prescriptions, vitals, medication administration, and nursing notes.",
    icon: HeartPulse,
    color: "from-[#0369A1] to-[#38BDF8]",
    gradient: "bg-gradient-to-br from-blue-500/20 to-sky-500/15",
  },
  {
    title: "Inpatient, Emergency & Surgery",
    description:
      "Manage admissions, bed allocation, patient transfers, discharge, and operation theatre workflows.",
    icon: Hospital,
    color: "from-[#0284C7] to-[#2DD4BF]",
    gradient: "bg-gradient-to-br from-cyan-500/20 to-teal-500/15",
  },
  {
    title: "Blood Bank",
    description:
      "Maintain donor records and track blood collections, available units, expiry dates, and dispensing.",
    icon: Droplets,
    color: "from-[#0369A1] to-[#0EA5E9]",
    gradient: "bg-gradient-to-br from-sky-500/20 to-indigo-500/15",
  },
  {
    title: "Built-In Team Chat",
    description:
      "Hospital staff can connect directly with one another in Rooks HMS through one-to-one chats, group conversations, and phone calls.",
    icon: MessageSquareMore,
    color: "from-[#0D9488] to-[#2DD4BF]",
    gradient: "bg-gradient-to-br from-teal-500/20 to-emerald-500/15",
  },
  {
    title: "Administration & Reporting",
    description:
      "Manage branches, staff rosters, and assign privileges. Review operational and financial reports.",
    icon: ClipboardList,
    color: "from-[#0284C7] to-[#0EA5E9]",
    gradient: "bg-gradient-to-br from-blue-500/20 to-cyan-500/15",
  },
  {
    title: "Billing & Payments",
    description:
      "Generate bills, collect payments, issue receipts, process refunds, and track outstanding balances.",
    icon: CreditCard,
    color: "from-[#0D9488] to-[#14B8A6]",
    gradient: "bg-gradient-to-br from-emerald-500/20 to-teal-500/15",
  },
  {
    title: "Laboratory & Diagnostics",
    description:
      "Track samples, record test results, and verify reports before release.",
    icon: FlaskConical,
    color: "from-[#0369A1] to-[#38BDF8]",
    gradient: "bg-gradient-to-br from-cyan-500/20 to-sky-500/15",
  },
  {
    title: "Pharmacy & Inventory",
    description:
      "Manage medicine stock and purchasing, handle sales and returns, and dispense prescriptions.",
    icon: Package,
    color: "from-[#0284C7] to-[#14B8A6]",
    gradient: "bg-gradient-to-br from-sky-500/20 to-teal-500/15",
  },
  {
    title: "End-to-End Hospital Management",
    description:
      "Manage every stage of the patient journey, from registration and consultation to diagnostics, pharmacy, inpatient care, billing, and discharge. All teams use a shared platform, with access based on their roles.",
    icon: Layers,
    color: "from-[#0284C7] to-[#0D9488]",
    gradient: "bg-gradient-to-br from-sky-500/25 to-teal-500/20",
    featured: true,
  },
];

const RooksHmsLanding = () => {
  const heroRef = useRef(null);
  const footerRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToContact = () => {
    if (footerRef.current) {
      footerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    }
  };

  const scrollToFeatures = () => {
    const el = document.getElementById("features");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#061224] text-white overflow-hidden font-sans">
      {/* Independent Rooks HMS Navbar */}
      <RooksHmsNavbar onCTAClick={scrollToContact} />

      {/* Ambient Background Layers (ServNex-inspired, healthcare palette) */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#0284C730,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#0D948825,_transparent_50%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0EA5E9] to-transparent" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -100, 0] }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 left-20 w-72 h-72 bg-[#0284C7]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-20 right-20 w-96 h-96 bg-[#0D9488]/15 rounded-full blur-3xl"
        />
      </div>

      {/* ================= SECTION 1: HERO ================= */}
      <section
        id="hero"
        ref={heroRef}
        className="relative pt-32 pb-20 px-4 min-h-screen flex items-center"
      >
        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 items-center">
            {/* LEFT COLUMN */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={isHeroInView ? "visible" : "hidden"}
              className="flex flex-col justify-center text-left"
            >
              <motion.div
                variants={fadeInUp}
                className="mb-6 inline-flex items-center gap-2.5 px-4 py-2 bg-gradient-to-r from-[#0284C7]/20 to-[#0D9488]/20 rounded-full border border-sky-400/30 backdrop-blur-sm w-fit"
              >
                <Sparkles className="w-4 h-4 text-[#38BDF8]" />
                <span className="text-[#38BDF8] text-sm font-medium">
                  Healthcare Platform by Rooks &amp; Brooks
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4rem] font-bold mb-6 leading-tight"
              >
                Rooks HMS –{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#0EA5E9] to-[#2DD4BF]">
                  Hospital Management System
                </span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-gray-300 mb-8 max-w-xl text-lg leading-relaxed"
              >
                Unify patient care and daily hospital operations on a single
                role-based platform—connecting reception, doctors, nurses,
                diagnostics, pharmacy, and billing across every branch.
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
                <motion.button
                  onClick={scrollToContact}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-8 py-4 bg-gradient-to-r from-[#0284C7] to-[#0D9488] rounded-xl flex items-center gap-2 font-semibold overflow-hidden cursor-pointer shadow-lg shadow-sky-500/20"
                >
                  <span className="relative z-10">Get Started</span>
                  <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-[#0D9488] to-[#0284C7]"
                    initial={{ x: "100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>

                <motion.button
                  onClick={scrollToFeatures}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 rounded-xl bg-white/5 border border-white/15 hover:border-sky-400/50 hover:bg-white/10 font-semibold text-white transition-all cursor-pointer"
                >
                  Explore Features
                </motion.button>
              </motion.div>
            </motion.div>

            {/* RIGHT COLUMN */}
            <motion.div
              variants={fadeInScale}
              initial="hidden"
              animate={isHeroInView ? "visible" : "hidden"}
              className="relative flex justify-center items-center"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full max-w-[650px]"
              >
                <div className="relative rounded-3xl p-4 bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/15 backdrop-blur-md shadow-2xl shadow-sky-900/30">
                  <img
                    src={heroMockup}
                    alt="Rooks HMS – Hospital Management System"
                    className="w-full h-auto max-h-[420px] object-contain mx-auto rounded-2xl"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: WHAT IS ROOKS HMS? ================= */}
      <section id="overview" className="py-28 px-4 relative scroll-mt-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-sky-900/30">
              <img
                src={hmsTeamImg}
                alt="Hospital care team using Rooks HMS"
                className="w-full h-80 sm:h-[400px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061224]/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-[#061224]/90 backdrop-blur-md p-4 rounded-xl border border-sky-400/25 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#0284C7] to-[#0D9488] rounded-lg flex items-center justify-center">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">
                    Role-Based Access
                  </p>
                  <p className="text-xs text-sky-300">One Unified Platform</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider px-4 py-2 bg-cyan-400/10 rounded-full inline-block mb-6">
              Overview
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              What is{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#2DD4BF]">
                Rooks HMS?
              </span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Rooks Hospital Management System helps hospitals manage patient care
              and daily operations. Reception teams can register patients and
              schedule appointments. Doctors and nurses can document
              consultations and care. Labs, pharmacy, and billing teams can
              manage their tasks through role-based access to the same platform.
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                "Reception & Appointments",
                "Doctors & Nursing Care",
                "Laboratory & Pharmacy",
                "Billing & Daily Operations",
              ].map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/10"
                >
                  <div className="p-1 bg-gradient-to-r from-[#0284C7] to-[#2DD4BF] rounded-full flex-shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm text-gray-200 font-medium">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 3: HOW WE HELP HOSPITALS MANAGE ================= */}
      <section id="management" className="py-28 px-4 relative scroll-mt-20">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider px-4 py-2 bg-cyan-400/10 rounded-full">
              Hospital Workflow
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 mt-4">
              How We Help{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#2DD4BF]">
                Hospitals Manage
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {managementPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeInUp}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group relative p-8 bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl border border-white/10 hover:border-sky-400/40 backdrop-blur-sm overflow-hidden transition-all"
                >
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${pillar.gradient}`}
                  />
                  <div
                    className={`p-4 bg-gradient-to-br ${pillar.color} rounded-xl inline-block mb-5 text-white relative z-10 shadow-lg`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold mb-5 relative z-10 text-white">
                    {pillar.title}
                  </h3>
                  <ul className="space-y-3.5 relative z-10">
                    {pillar.items.map((item, j) => (
                      <motion.li
                        key={item}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: j * 0.05 }}
                        className="flex items-center gap-3 text-gray-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#0EA5E9] to-[#2DD4BF]"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 4: NEXT-GENERATION AI POWERED HEALTHCARE ================= */}
      <section id="ai-healthcare" className="py-28 px-4 relative scroll-mt-20">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider px-4 py-2 bg-cyan-400/10 rounded-full inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Intelligent Healthcare
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 mt-4">
              Next-Generation{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#2DD4BF]">
                AI Powered Healthcare
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {aiCapabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  variants={fadeInUp}
                  whileHover={{ y: -10 }}
                  className="group relative p-7 bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl border border-white/10 hover:border-sky-400/50 transition-all backdrop-blur-sm overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${cap.gradient}`}
                  />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`p-3 bg-gradient-to-br ${cap.color} rounded-xl text-white shadow-lg shadow-sky-500/20`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/20 text-sky-300 text-xs font-semibold">
                        {cap.badge}
                      </span>
                    </div>
                    <h3 className="font-bold text-xl text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#38BDF8] group-hover:to-white transition-all leading-snug">
                      {cap.title}
                    </h3>
                  </div>
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#0EA5E9] to-[#2DD4BF]"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 5: WHY CHOOSE ROOKS HMS? ================= */}
      <section id="why-choose" className="py-28 px-4 relative scroll-mt-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider px-4 py-2 bg-cyan-400/10 rounded-full inline-block mb-6">
              Unified Platform
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Why Choose{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#2DD4BF]">
                Rooks HMS?
              </span>
            </h2>
            <p className="text-gray-300 mb-8 text-lg leading-relaxed">
              Rooks HMS brings your hospital department together on one platform.
              Role-based access puts the right tools within reach for every
              team, that makes hospital staff focus on their daily tasks
              hassle-free with reports and audit logs in one place, hospital
              leaders can compare branch performance and quickly monitor
              attention required areas.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                <ShieldCheck className="w-6 h-6 text-[#38BDF8] mb-2" />
                <h3 className="font-bold text-white text-base">
                  Role-Based Access
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                  Right tools within reach for every hospital team.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white/[0.04] border border-white/10">
                <Building2 className="w-6 h-6 text-[#2DD4BF] mb-2" />
                <h3 className="font-bold text-white text-base">
                  Reports &amp; Audit Logs
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                  Compare branch performance and monitor key areas.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-sky-900/30 bg-white/5 p-3">
              <img
                src={whyChooseImg}
                alt="Why Choose Rooks HMS"
                className="w-full h-auto rounded-xl object-contain"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 6: APPLICATION FEATURES ================= */}
      <section id="features" className="py-28 px-4 relative scroll-mt-20">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-cyan-400 font-semibold text-sm uppercase tracking-wider px-4 py-2 bg-cyan-400/10 rounded-full">
              Complete Capabilities
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 mt-4">
              Application{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#2DD4BF]">
                Features
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {applicationFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={fadeInUp}
                  whileHover={{ y: -10 }}
                  className={`group relative bg-gradient-to-br from-white/5 to-white/[0.02] rounded-2xl border border-white/10 hover:border-sky-400/50 transition-all backdrop-blur-sm overflow-hidden p-8 ${
                    feature.featured ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${feature.gradient}`}
                  />
                  <div className="relative z-10">
                    <div
                      className={`mb-5 p-3 bg-gradient-to-br ${feature.color} rounded-xl w-fit text-white shadow-lg shadow-sky-500/20`}
                    >
                      <Icon className="w-7 h-7" />
                    </div>
                    <h3 className="font-bold text-xl mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#38BDF8] group-hover:to-white transition-all">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300/90 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#0EA5E9] to-[#2DD4BF]"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ================= SECTION 7: ALL-ROUND IT SUPPORT BANNER ================= */}
      <section id="support" className="py-24 px-4 relative scroll-mt-20">
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden bg-gradient-to-br from-[#0284C7] via-[#0B3470] to-[#0D9488] rounded-3xl shadow-2xl shadow-sky-900/40"
          >
            {/* Background Effects */}
            <div className="absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_white_0%,_transparent_50%)] opacity-10" />
              <motion.div
                animate={{ x: [0, 80, 0], y: [0, -80, 0] }}
                transition={{ duration: 15, repeat: Infinity }}
                className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-3xl"
              />
              <motion.div
                animate={{ x: [0, -80, 0], y: [0, 80, 0] }}
                transition={{ duration: 20, repeat: Infinity }}
                className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-3xl"
              />
            </div>

            <div className="relative z-10 p-8 sm:p-12 lg:p-16">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-3 mb-6">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1.5 shadow-md">
                      <img
                        src={hmsLogo}
                        alt="Rooks HMS"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 text-sky-100 text-xs font-semibold uppercase tracking-wider">
                      <Headphones className="w-4 h-4" />
                      Dedicated Support
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-8 text-white leading-tight">
                    All-Round IT Support for Your Hospital. Keep Rooks HMS
                    running with software, hardware, and network support.
                  </h2>

                  <motion.button
                    onClick={scrollToContact}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-3 px-9 py-4 bg-white text-[#0B3470] rounded-xl font-bold text-base shadow-xl hover:bg-sky-50 transition-all cursor-pointer"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="lg:col-span-5 flex justify-center">
                  <motion.img
                    src={hospitalSupportImg}
                    alt="All-Round IT Support for Your Hospital"
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-full max-w-[340px] rounded-2xl border border-white/20 shadow-2xl object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Existing Website Footer & Contact Us Section */}
      <div ref={footerRef}>
        <Footer />
      </div>
    </div>
  );
};

export default RooksHmsLanding;
