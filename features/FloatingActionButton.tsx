"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, ArrowUp, Mail } from "lucide-react";
import { MdSupportAgent } from "react-icons/md";
import { ImWhatsapp } from "react-icons/im";

export default function FloatingButtons() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsExpanded(false);
      }
    };

    if (isExpanded) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isExpanded]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const contactButtons = [
    {
      icon: Phone,
      label: "Gọi ngay",
      href: "tel:0344535812",
      color: "bg-[#05bcdd] hover:bg-[#56cadd]",
      delay: 0.1,
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:simhubglobal2022@gmail.com",
      color: "bg-[#05bcdd] hover:bg-[#56cadd]",
      delay: 0.2,
    },
    {
      icon: ImWhatsapp,
      label: "Zalo",
      href: "https://zalo.me/0344535812",
      color: "bg-[#05bcdd] hover:bg-[#56cadd]",
      delay: 0.3,
    },
  ];

  return (
    <>
      {/* Main Floating Action Button */}
      <motion.div
        ref={buttonRef}
        className="fixed top-[50%] right-4 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3, delay: 1 }}
      >
        {/* Contact Options */}
        <AnimatePresence>
          {isExpanded && (
            <div className="absolute bottom-16 right-0 space-y-3">
              {contactButtons.map((button) => (
                <motion.a
                  key={button.label}
                  href={button.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 50, scale: 0 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 50, scale: 0 }}
                  transition={{ duration: 0.3, delay: button.delay }}
                  className={`flex items-center space-x-3 ${button.color} border-2 border-white text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group`}
                  whileHover={{ x: -5 }}
                >
                  <button.icon className="w-5 h-5" />
                  <span className="text-sm font-medium whitespace-nowrap">
                    {button.label}
                  </span>
                </motion.a>
              ))}
            </div>
          )}
        </AnimatePresence>

        {/* Main Button */}
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`w-14 h-14 ${
            isExpanded
              ? "bg-[#05bcdd] rotate-45"
              : "bg-gradient-to-r from-[#05bcdd] to-[#05bcdd] "
          } text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {isExpanded ? (
            <span className="text-2xl font-light">×</span>
          ) : (
            <MdSupportAgent className="w-8 h-8 group-hover:scale-110 transition-transform" />
          )}
        </motion.button>

        {/* Pulse Animation */}
        {!isExpanded && (
          <motion.div
            className="absolute inset-0 bg-[#05bcdd] rounded-full -z-10"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        )}
      </motion.div>

      {/* Scroll to Top Button */}
    </>
  );
}
