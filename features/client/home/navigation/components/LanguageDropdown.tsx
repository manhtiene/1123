import { ChevronDown, Globe } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { Language } from "../types/navigation-type";

interface LanguageDropdownProps {
  languages: Language[];
  locale: string;
  showDropdown: boolean;
  setShowDropdown: (show: boolean) => void;
  switchLanguage: (langCode: string, isMobile: boolean) => void;
  isMobile?: boolean;
}

export const LanguageDropdown = ({
  languages,
  locale,
  showDropdown,
  setShowDropdown,
  switchLanguage,
  isMobile = false,
}: LanguageDropdownProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  return (
    <div className={`relative ${isMobile ? "pt-4" : ""}`} ref={dropdownRef}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowDropdown(!showDropdown);
        }}
        type="button"
        aria-haspopup="true"
        aria-expanded={showDropdown}
        className={`flex items-center space-x-2 border border-gray-300 rounded-full px-4 py-2 text-gray-700 text-base font-semibold hover:bg-gray-100 focus:outline-none transition-colors ${
          isMobile ? "w-full justify-center" : ""
        }`}
        style={{ touchAction: "manipulation" }}
      >
        <Globe className="w-4 h-4" />
        <span>Language</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {showDropdown && (
        <div
          className={`mt-2 bg-white border border-gray-300 rounded-md shadow-lg z-10 ${
            isMobile ? "" : "absolute right-0 w-40"
          }`}
          role="menu"
          aria-orientation="vertical"
          onClick={(e) => e.stopPropagation()}
        >
          <ul className="text-sm text-gray-700">
            {languages.map((language) => (
              <li
                key={language.code}
                className={`flex items-center space-x-2 px-4 py-3 hover:bg-gray-100 cursor-pointer transition-colors ${
                  language.code === locale ? "bg-blue-50 text-[#5bc0eb]" : ""
                }`}
                role="menuitem"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  switchLanguage(language.code, isMobile);
                }}
              >
                <Image
                  src={language.flag || "/placeholder.svg"}
                  alt={`${language.name} flag`}
                  width={20}
                  height={15}
                  className="w-5 h-auto rounded-sm"
                />
                <span className="font-medium">{language.name}</span>
                {language.code === locale && (
                  <span className="ml-auto text-[#5bc0eb]">✓</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
