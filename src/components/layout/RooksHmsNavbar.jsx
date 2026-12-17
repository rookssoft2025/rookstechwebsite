import React, { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, ArrowRight } from "lucide-react";
import hmsLogo from "../../assets/mobile_apps_asstes/HMS/HMS app  logo-01.svg";

const navItems = [
  { id: "hero", label: "Home" },
  { id: "overview", label: "Overview" },
  { id: "management", label: "Management" },
  { id: "ai-healthcare", label: "AI Healthcare" },
  { id: "why-choose", label: "Why Rooks HMS" },
  { id: "features", label: "Features" },
  { id: "support", label: "Support" },
];

const RooksHmsNavbar = ({ onCTAClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#061224]/90 backdrop-blur-lg border-b border-sky-400/20 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Rooks HMS Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => handleNavClick("hero")}
          >
            <div className="h-10 w-10 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-md shadow-sky-500/10">
              <img
                src={hmsLogo}
                alt="Rooks HMS"
                className="h-full w-full object-contain"
              />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-white via-sky-100 to-teal-200 bg-clip-text text-transparent">
              Rooks HMS
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeSection === item.id
                    ? "text-[#38BDF8] drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onCTAClick}
              className="group relative px-6 py-3 bg-gradient-to-r from-[#0284C7] to-[#0D9488] rounded-xl flex items-center gap-2 font-semibold text-white overflow-hidden cursor-pointer shadow-lg shadow-sky-500/20"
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
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden mt-4 overflow-hidden"
            >
              <div className="bg-[#0B1B33]/95 backdrop-blur-xl rounded-2xl border border-sky-400/25 p-6">
                <ul className="space-y-3">
                  {navItems.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <button
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-all duration-200 ${
                          activeSection === item.id
                            ? "bg-sky-500/20 text-[#38BDF8] border border-sky-400/40"
                            : "text-gray-300 hover:bg-white/5 hover:text-white"
                        }`}
                      >
                        <span className="font-medium">{item.label}</span>
                        <ChevronRight className="w-4 h-4 opacity-50" />
                      </button>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onCTAClick();
                    }}
                    className="w-full py-3.5 bg-gradient-to-r from-[#0284C7] to-[#0D9488] rounded-xl font-semibold text-white flex items-center justify-center gap-2"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default RooksHmsNavbar;
