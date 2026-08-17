// components/common/Header.tsx
"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      
      // Determine which section is currently in view
      const sections = ['hero', 'about', 'services', 'gallery', 'FAQ', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);

    // Set initial active section
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Function to handle nav link click
  const handleNavLinkClick = (sectionId: string) => {
    setActiveSection(sectionId);
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // Function to scroll to contact section
  const scrollToContact = () => {
    setActiveSection("contact");
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled 
          ? 'border-b bg-white/98 backdrop-blur-lg shadow-sm supports-[backdrop-filter]:bg-white/95' 
          : 'border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60'
      }`}
    >
      <div className="container mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 flex h-20 sm:h-24 items-center justify-between">
        {/* Left side - Logo */}
        <div className="flex items-center gap-1.5 xs:gap-2 min-w-0 flex-shrink-0">
          <div className="flex items-center gap-1.5 xs:gap-2 sm:gap-3">
            <Image
              src="/brightnest-logo-blue-v2.png"
              alt="BrightNest Cleaning logo"
              width={96}
              height={96}
              className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 object-contain flex-shrink-0"
              priority
            />
            <div className="flex flex-col min-w-0">
              <span className="text-sm xs:text-base sm:text-lg lg:text-xl xl:text-2xl font-bold text-blue-700 truncate leading-tight">
                BrightNest
              </span>
              <span className="text-xs xs:text-xs sm:text-sm lg:text-base font-medium text-gray-600 -mt-0.5 xs:-mt-0.5 sm:-mt-1 truncate leading-tight">
                Cleaning
              </span>
            </div>
          </div>
        </div>

        {/* Center - Navigation Links (Large screens only) */}
        <nav className="hidden xl:flex items-center gap-6 2xl:gap-8 mx-4">
          <a 
            href="#hero" 
            className={`text-sm 2xl:text-base font-medium transition-colors whitespace-nowrap hover:scale-105 transition-transform relative py-1 px-2 rounded-md ${
              activeSection === "hero" 
                ? "text-blue-700 bg-blue-100 scale-105 font-semibold" 
                : "hover:text-blue-700"
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleNavLinkClick("hero");
            }}
          >
            Home
          </a>
          <a 
            href="#about" 
            className={`text-sm 2xl:text-base font-medium transition-colors whitespace-nowrap hover:scale-105 transition-transform relative py-1 px-2 rounded-md ${
              activeSection === "about" 
                ? "text-blue-700 bg-blue-100 scale-105 font-semibold" 
                : "hover:text-blue-700"
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleNavLinkClick("about");
            }}
          >
            About
          </a>
          <a 
            href="#services" 
            className={`text-sm 2xl:text-base font-medium transition-colors whitespace-nowrap hover:scale-105 transition-transform relative py-1 px-2 rounded-md ${
              activeSection === "services" 
                ? "text-blue-700 bg-blue-100 scale-105 font-semibold" 
                : "hover:text-blue-700"
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleNavLinkClick("services");
            }}
          >
            Services
          </a>
          <a 
            href="#gallery" 
            className={`text-sm 2xl:text-base font-medium transition-colors whitespace-nowrap hover:scale-105 transition-transform relative py-1 px-2 rounded-md ${
              activeSection === "gallery" 
                ? "text-blue-700 bg-blue-100 scale-105 font-semibold" 
                : "hover:text-blue-700"
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleNavLinkClick("gallery");
            }}
          >
            Gallery
          </a>
          <a 
            href="#FAQ" 
            className={`text-sm 2xl:text-base font-medium transition-colors whitespace-nowrap hover:scale-105 transition-transform relative py-1 px-2 rounded-md ${
              activeSection === "FAQ" 
                ? "text-blue-700 bg-blue-100 scale-105 font-semibold" 
                : "hover:text-blue-700"
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleNavLinkClick("FAQ");
            }}
          >
            FAQ
          </a>
          <a 
            href="#testimonials" 
            className={`text-sm 2xl:text-base font-medium transition-colors whitespace-nowrap hover:scale-105 transition-transform relative py-1 px-2 rounded-md ${
              activeSection === "testimonials" 
                ? "text-blue-700 bg-blue-100 scale-105 font-semibold" 
                : "hover:text-blue-700"
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleNavLinkClick("testimonials");
            }}
          >
            Reviews
          </a>
          <a 
            href="#contact" 
            className={`text-sm 2xl:text-base font-medium transition-colors whitespace-nowrap hover:scale-105 transition-transform relative py-1 px-2 rounded-md ${
              activeSection === "contact" 
                ? "text-blue-700 bg-blue-100 scale-105 font-semibold" 
                : "hover:text-blue-700"
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleNavLinkClick("contact");
            }}
          >
            Contact
          </a>
        </nav>

        {/* Right side - Buttons and Menu */}
        <div className="flex items-center gap-1 xs:gap-1.5 sm:gap-2 flex-shrink-0">
          {/* Desktop buttons (Large screens) */}
          <div className="hidden xl:flex items-center gap-3 2xl:gap-4">
            <Button 
              className="text-sm 2xl:text-base px-4 2xl:px-6 py-2 2xl:py-2.5 bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all"
              onClick={scrollToContact}
            >
              Book a Cleaning
            </Button>
          </div>

          {/* Mobile menu button */}
          <button 
            className="xl:hidden p-1 xs:p-1.5 sm:p-2 ml-1 xs:ml-1.5 sm:ml-2 flex-shrink-0 hover:bg-gray-100 rounded-md transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="16" 
              height="16" 
              className="xs:w-5 xs:h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7"
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              {isMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile/Tablet menu overlay */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm xl:hidden z-40" 
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Menu panel */}
          <div className="xl:hidden fixed top-12 xs:top-14 sm:top-16 lg:top-18 left-0 right-0 bg-white border-t shadow-lg z-50 max-h-[calc(100vh-3rem)] xs:max-h-[calc(100vh-3.5rem)] sm:max-h-[calc(100vh-4rem)] lg:max-h-[calc(100vh-4.5rem)] overflow-y-auto">
            <div className="container mx-auto px-3 xs:px-4 sm:px-6 py-3 xs:py-4 sm:py-6">
              <nav className="flex flex-col gap-2 xs:gap-3 sm:gap-4">
                <a 
                  href="#hero" 
                  className={`text-sm xs:text-base font-medium transition-colors py-2 xs:py-2.5 sm:py-3 border-b border-gray-100 rounded-t-md px-2 -mx-2 ${
                    activeSection === "hero" 
                      ? "text-blue-700 bg-blue-100 font-semibold" 
                      : "hover:text-blue-700 hover:bg-blue-50/50"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLinkClick("hero");
                  }}
                >
                  Home
                </a>
                <a 
                  href="#about" 
                  className={`text-sm xs:text-base font-medium transition-colors py-2 xs:py-2.5 sm:py-3 border-b border-gray-100 rounded-md px-2 -mx-2 ${
                    activeSection === "about" 
                      ? "text-blue-700 bg-blue-100 font-semibold" 
                      : "hover:text-blue-700 hover:bg-blue-50/50"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLinkClick("about");
                  }}
                >
                  About
                </a>
                <a 
                  href="#services" 
                  className={`text-sm xs:text-base font-medium transition-colors py-2 xs:py-2.5 sm:py-3 border-b border-gray-100 rounded-md px-2 -mx-2 ${
                    activeSection === "services" 
                      ? "text-blue-700 bg-blue-100 font-semibold" 
                      : "hover:text-blue-700 hover:bg-blue-50/50"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLinkClick("services");
                  }}
                >
                  Services
                </a>
                <a 
                  href="#gallery" 
                  className={`text-sm xs:text-base font-medium transition-colors py-2 xs:py-2.5 sm:py-3 border-b border-gray-100 rounded-md px-2 -mx-2 ${
                    activeSection === "gallery" 
                      ? "text-blue-700 bg-blue-100 font-semibold" 
                      : "hover:text-blue-700 hover:bg-blue-50/50"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLinkClick("gallery");
                  }}
                >
                  Gallery
                </a>
                <a 
                  href="#FAQ" 
                  className={`text-sm xs:text-base font-medium transition-colors py-2 xs:py-2.5 sm:py-3 border-b border-gray-100 rounded-md px-2 -mx-2 ${
                    activeSection === "FAQ" 
                      ? "text-blue-700 bg-blue-100 font-semibold" 
                      : "hover:text-blue-700 hover:bg-blue-50/50"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLinkClick("FAQ");
                  }}
                >
                  FAQ
                </a>
                <a 
                  href="#testimonials" 
                  className={`text-sm xs:text-base font-medium transition-colors py-2 xs:py-2.5 sm:py-3 border-b border-gray-100 rounded-md px-2 -mx-2 ${
                    activeSection === "testimonials" 
                      ? "text-blue-700 bg-blue-100 font-semibold" 
                      : "hover:text-blue-700 hover:bg-blue-50/50"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLinkClick("testimonials");
                  }}
                >
                  Reviews
                </a>
                <a 
                  href="#contact" 
                  className={`text-sm xs:text-base font-medium transition-colors py-2 xs:py-2.5 sm:py-3 border-b border-gray-100 last:border-b-0 rounded-b-md px-2 -mx-2 ${
                    activeSection === "contact" 
                      ? "text-blue-700 bg-blue-100 font-semibold" 
                      : "hover:text-blue-700 hover:bg-blue-50/50"
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavLinkClick("contact");
                  }}
                >
                  Contact
                </a>
                
                {/* Mobile menu buttons */}
                <div className="flex flex-col xs:flex-row gap-2 xs:gap-3 sm:gap-4 pt-3 xs:pt-4 sm:pt-6 mt-3 xs:mt-4 sm:mt-6 border-t border-gray-200">
                  <Button 
                    className="w-full xs:flex-1 text-sm xs:text-base py-2.5 xs:py-3 bg-blue-600 hover:bg-blue-700" 
                    onClick={scrollToContact}
                  >
                    Book a Cleaning
                  </Button>
                </div>
              </nav>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
