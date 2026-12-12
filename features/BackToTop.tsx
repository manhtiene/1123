"use client";

import { useEffect, useState } from "react";
import { GrUp } from "react-icons/gr";

const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    const scrollPosition = window.scrollY;
    if (scrollPosition > 50) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    toggleVisibility();
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <div className="fixed bottom-2 md:bottom-10  right-4 lg:right-6 z-[1000]">
      {isVisible && (
        <div className="relative group">
          <button
            onClick={scrollToTop}
            className="flex items-center justify-center p-3 lg:p-4 rounded-full bg-gradient-to-r from-[#05b9d9] to-[#0099ff] text-white 
    hover:from-[#c7e4cb] hover:to-[#56cadd] hover:scale-105 
    transition-all duration-300 ease-in-out shadow-lg"
            aria-label="Back to top"
          >
            <GrUp />
          </button>
        </div>
      )}
    </div>
  );
};

export default BackToTop;
