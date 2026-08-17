"use client";
import { useEffect, useRef, useState } from "react";

export default function HeroSection() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!galleryRef.current || isMobile) return;
      
      const gallery = galleryRef.current;
      const images = gallery.querySelectorAll('.gallery-image');
      const centerIndex = Math.floor(images.length / 2);
      
      // Calculate mouse position relative to gallery center
      const rect = gallery.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;
      
      // Apply subtle movement to images based on mouse position
      images.forEach((img, index) => {
        const element = img as HTMLElement;
        const distanceFromCenter = Math.abs(index - centerIndex);
        const moveX = (mouseX / window.innerWidth) * 20 * (1 - distanceFromCenter * 0.3);
        const moveY = (mouseY / window.innerHeight) * 10 * (1 - distanceFromCenter * 0.3);
        
        element.style.transform = `perspective(1000px) rotateY(${getRotation(index)}deg) translate(${moveX}px, ${moveY}px) scale(${getScale(index)})`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, [isMobile]);

  const getRotation = (index: number) => {
    const rotations = [25, 15, 0, -15, -25];
    return rotations[index] || 0;
  };

  const getScale = (index: number) => {
    // Center image (index 2) gets larger scale, others smaller
    const scales = [0.8, 0.9, 1.1, 0.9, 0.8];
    return scales[index] || 1;
  };

  return (
    <div className="relative bg-white text-black min-h-[60vh] sm:min-h-[65vh] md:min-h-[70vh] lg:min-h-[75vh] xl:min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-100 via-transparent to-transparent"></div>
      
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 relative z-10 py-4 sm:py-6 md:py-8 lg:py-10 xl:py-12">
        <div className="flex flex-col items-center text-center mb-4 sm:mb-6 md:mb-8 lg:mb-10 xl:mb-12">
          {/* Headline - Fluid typography with consistent visual hierarchy */}
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold mb-2 sm:mb-3 md:mb-4 leading-tight px-1 sm:px-2">
            More <span className="text-blue-600">Cleanliness</span>, Less Work
          </h1>
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold mb-2 sm:mb-3 md:mb-4 text-gray-800 px-1 sm:px-2">
            Get Your <span className="text-blue-600">Time Back</span>
          </h2>
          
          {/* Subtext - Responsive sizing with consistent proportions */}
          <p className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl text-gray-600 mb-4 sm:mb-6 md:mb-8 max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-2xl mx-auto px-1 sm:px-2 leading-relaxed">
            Time is precious, and our professional cleaning services help you save it. 
            Let us handle the cleaning while you focus on what matters most.
          </p>
        </div>

        {/* 3D Perspective Image Gallery - Enhanced Responsive Design */}
        <div ref={galleryRef} className="w-full perspective-gallery">
          {/* Desktop/Tablet Layout (5 images in a row) - Responsive scaling */}
          <div className="hidden sm:flex justify-center items-center gap-1 sm:gap-2 md:gap-3 lg:gap-4 xl:gap-6 2xl:gap-8 px-1 sm:px-2 md:px-4">
            {/* Left side images (angled toward right) */}
            <div className="w-[18%] sm:w-[19%] md:w-[18.5%] lg:w-[18%] xl:w-[17%] gallery-image transform-gpu transition-all duration-500"
                 style={{ transform: 'perspective(1000px) rotateY(25deg) scale(0.8)' }}>
              <div className="aspect-[3/4] bg-gradient-to-br from-gray-200 to-gray-300 rounded-md sm:rounded-lg md:rounded-xl shadow-md sm:shadow-lg overflow-hidden flex items-center justify-center border border-gray-300">
                <img 
                  src="/placeholder-residential.png" 
                  alt="Residential cleaning" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="w-[19%] sm:w-[20%] md:w-[19.5%] lg:w-[19%] xl:w-[18%] gallery-image transform-gpu transition-all duration-500"
                 style={{ transform: 'perspective(1000px) rotateY(15deg) scale(0.9)' }}>
              <div className="aspect-[3/4] bg-gradient-to-br from-blue-200 to-blue-300 rounded-md sm:rounded-lg md:rounded-xl shadow-md sm:shadow-lg overflow-hidden flex items-center justify-center border border-gray-300">
                <img 
                  src="/placeholder-commercial.png" 
                  alt="Commercial cleaning" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Center image - Enhanced responsive sizing with consistent proportions */}
            <div className="w-[26%] sm:w-[24%] md:w-[25%] lg:w-[26%] xl:w-[28%] gallery-image transform-gpu z-10 transition-all duration-500 mx-1 sm:mx-2 md:mx-3 lg:mx-4"
                 style={{ transform: 'perspective(1000px) rotateY(0deg) scale(1.1)' }}>
              <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg sm:rounded-xl md:rounded-2xl lg:rounded-3xl shadow-lg sm:shadow-xl overflow-hidden flex items-center justify-center border border-gray-300">
                <img 
                  src="/placeholder-premium.png" 
                  alt="Premium cleaning service" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Right side images (angled toward left) */}
            <div className="w-[19%] sm:w-[20%] md:w-[19.5%] lg:w-[19%] xl:w-[18%] gallery-image transform-gpu transition-all duration-500"
                 style={{ transform: 'perspective(1000px) rotateY(-15deg) scale(0.9)' }}>
              <div className="aspect-[3/4] bg-gradient-to-br from-gray-200 to-gray-300 rounded-md sm:rounded-lg md:rounded-xl shadow-md sm:shadow-lg overflow-hidden flex items-center justify-center border border-gray-300">
                <img 
                  src="/placeholder-deep-cleaning.png" 
                  alt="Deep cleaning" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="w-[18%] sm:w-[19%] md:w-[18.5%] lg:w-[18%] xl:w-[17%] gallery-image transform-gpu transition-all duration-500"
                 style={{ transform: 'perspective(1000px) rotateY(-25deg) scale(0.8)' }}>
              <div className="aspect-[3/4] bg-gradient-to-br from-blue-200 to-blue-300 rounded-md sm:rounded-lg md:rounded-xl shadow-md sm:shadow-lg overflow-hidden flex items-center justify-center border border-gray-300">
                <img 
                  src="/placeholder-vacation.png" 
                  alt="Vacation rental cleaning" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Mobile Layout (3 images in a row) - Enhanced mobile responsiveness */}
          <div className="flex sm:hidden justify-center items-center gap-2 px-3">
            <div className="w-[22%] gallery-image" style={{ transform: 'perspective(1000px) rotateY(25deg) scale(0.85)' }}>
              <div className="aspect-[3/4] bg-gradient-to-br from-blue-200 to-blue-300 rounded-lg shadow-lg overflow-hidden flex items-center justify-center border border-gray-300">
                <img 
                  src="/placeholder-commercial.png" 
                  alt="Commercial cleaning" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="w-[36%] gallery-image z-10 mx-2" style={{ transform: 'perspective(1000px) rotateY(0deg) scale(1)' }}>
              <div className="aspect-[3/4] bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl shadow-lg overflow-hidden flex items-center justify-center border border-gray-300">
                <img 
                  src="/placeholder-premium.png" 
                  alt="Premium cleaning service" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="w-[22%] gallery-image" style={{ transform: 'perspective(1000px) rotateY(-25deg) scale(0.85)' }}>
              <div className="aspect-[3/4] bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg shadow-lg overflow-hidden flex items-center justify-center border border-gray-300">
                <img 
                  src="/placeholder-deep-cleaning.png" 
                  alt="Deep cleaning" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Enhanced CSS for improved responsiveness */}
      <style jsx>{`
        .perspective-gallery {
          max-width: 100%;
          overflow: visible;
          padding: 1rem 0;
        }

        .gallery-image {
          transition: transform 0.5s ease;
        }

        /* Mobile optimizations */
        @media (max-width: 639px) {
          .perspective-gallery {
            padding: 0.5rem 0;
          }
          
          .gallery-image {
            transition: transform 0.3s ease;
          }
        }

        /* Tablet optimizations */
        @media (min-width: 640px) and (max-width: 1023px) {
          .gallery-image > div {
            box-shadow: 0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          }
        }

        /* Desktop optimizations */
        @media (min-width: 1024px) {
          .gallery-image > div {
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          }
        }

        /* Landscape mobile devices */
        @media (max-width: 767px) and (orientation: landscape) {
          .gallery-image > div {
            aspect-ratio: 4/3 !important;
          }
        }

        /* High DPI displays */
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
          .gallery-image img {
            image-rendering: -webkit-optimize-contrast;
            image-rendering: crisp-edges;
          }
        }

        /* Reduced motion preferences */
        @media (prefers-reduced-motion: reduce) {
          .gallery-image {
            transition: none;
          }
        }

        /* Focus states for accessibility */
        .gallery-image:focus-within {
          outline: 2px solid #3b82f6;
          outline-offset: 4px;
          border-radius: 0.75rem;
        }

        /* Container max-width adjustments for different screens */
        @media (min-width: 1536px) {
          .container {
            max-width: 1400px;
          }
        }
      `}</style>
    </div>
  );
}