import { 
  Sparkles, 
  Home, 
  Calendar,
  CheckCircle,
} from "lucide-react";

export default function CleaningServices() {
  const services = [
    {
      title: "Airbnb Cleaning",
      description: "Elevate your Airbnb hosting game with our meticulous service that ensures each guest steps into a spotless haven.",
      icon: Home,
      features: ["General Cleaning", "Bathrooms", "Bedrooms", "Entrance and Common Areas"]
    },
    {
      title: "Regular Cleaning",
      description: "Maintain a consistent level of cleanliness with our regular upkeep service that leaves your space inviting.",
      icon: Calendar,
      features: ["Dusting & Vacuuming", "Surface Cleaning", "Kitchen Maintenance", "Bathroom Refresh"]
    },
    {
      title: "Deep Cleaning",
      description: "Experience the ultimate in cleanliness with our thorough restoration of hygiene and freshness.",
      icon: Sparkles,
      features: ["Grout Cleaning", "Appliance Deep Clean", "Inside Cabinets", "Window Cleaning"]
    }
  ];

  // Function to scroll to contact section
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Enhanced Responsive Services Section */}
      <section className="py-8 sm:py-10 md:py-12 lg:py-16 xl:py-20 2xl:py-24 px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 bg-slate-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-16 xl:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4 md:mb-6 text-slate-900 px-2">
              Our Services
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-600 max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl mx-auto px-2 leading-relaxed">
              Our meticulous attention to detail and commitment to excellence set us apart as a trusted partner.
            </p>
          </div>

          {/* Enhanced Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div 
                  key={index} 
                  className="border-0 shadow-sm hover:shadow-md transition-all duration-300 bg-white rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden group hover:scale-[1.02] hover:-translate-y-1"
                >
                  <div className="p-4 sm:p-5 md:p-6 lg:p-8 xl:p-10">
                    {/* Responsive Icon Container */}
                    <div className="flex justify-center mb-4 sm:mb-5 md:mb-6">
                      <div className="p-2 sm:p-3 md:p-4 lg:p-5 bg-blue-50 rounded-full transition-all duration-300 group-hover:bg-blue-100 group-hover:scale-110">
                        <Icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 lg:h-9 lg:w-9 xl:h-10 xl:w-10 text-blue-600" />
                      </div>
                    </div>
                    
                    {/* Responsive Title */}
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center mb-3 sm:mb-4 md:mb-5 text-slate-900">
                      {service.title}
                    </h3>
                    
                    {/* Responsive Description */}
                    <p className="text-sm sm:text-base md:text-lg text-slate-600 text-center mb-4 sm:mb-5 md:mb-6 leading-relaxed px-1 sm:px-2">
                      {service.description}
                    </p>
                    
                    {/* Responsive Features List */}
                    <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-7 md:mb-8">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-xs sm:text-sm md:text-base text-slate-600">
                          <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-green-500 mr-2 sm:mr-3 flex-shrink-0" />
                          <span className="leading-relaxed">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {/* Responsive Button - Changed to link to contact section */}
                    <button 
                      onClick={scrollToContact}
                      className="w-full py-2 sm:py-2.5 md:py-3 lg:py-3.5 xl:py-4 px-4 sm:px-6 md:px-8 text-sm sm:text-base md:text-lg font-medium border border-slate-300 rounded-md sm:rounded-lg md:rounded-xl text-slate-700 bg-white hover:bg-slate-50 hover:border-blue-400 hover:text-blue-600 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
                    >
                      Contact Us
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Enhanced Responsive Grid for Medium Screens */}
          <div className="hidden md:block lg:hidden mt-8 md:mt-12">
            {services.length % 2 !== 0 && (
              <div className="flex justify-center">
                <div className="w-full max-w-md">
                  {/* Third card centered on medium screens */}
                  <div className="border-0 shadow-sm hover:shadow-md transition-all duration-300 bg-white rounded-xl overflow-hidden group hover:scale-[1.02] hover:-translate-y-1">
                    <div className="p-6">
                      <div className="flex justify-center mb-5">
                        <div className="p-4 bg-blue-50 rounded-full transition-all duration-300 group-hover:bg-blue-100 group-hover:scale-110">
                          <Sparkles className="h-8 w-8 text-blue-600" />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-center mb-4 text-slate-900">
                        {services[2].title}
                      </h3>
                      <p className="text-base text-slate-600 text-center mb-5 leading-relaxed">
                        {services[2].description}
                      </p>
                      <ul className="space-y-2 mb-6">
                        {services[2].features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-slate-600">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <button 
                        onClick={scrollToContact}
                        className="w-full py-3 px-6 text-base font-medium border border-slate-300 rounded-lg text-slate-700 bg-white hover:bg-slate-50 hover:border-blue-400 hover:text-blue-600 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
                      >
                        Contact Us
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Enhanced CSS for Additional Responsiveness */}
      <style jsx>{`
        /* Extra small devices (portrait phones) */
        @media (max-width: 475px) {
          .container {
            padding-left: 1rem;
            padding-right: 1rem;
          }
        }

        /* Small devices optimization */
        @media (min-width: 640px) and (max-width: 767px) {
          .grid > div {
            max-width: 400px;
            margin: 0 auto;
          }
        }

        /* Medium devices - 2 column layout */
        @media (min-width: 768px) and (max-width: 1023px) {
          .grid {
            grid-template-columns: repeat(2, 1fr);
          }
          
          .grid > div:nth-child(3) {
            display: none; /* Hide third card in main grid */
          }
        }

        /* Large devices and up - 3 column layout */
        @media (min-width: 1024px) {
          .hidden.md\\:block.lg\\:hidden {
            display: none !important;
          }
        }

        /* Focus states for accessibility */
        button:focus-visible {
          outline: 2px solid #3b82f6;
          outline-offset: 2px;
        }

        /* Hover effects enhancement */
        @media (hover: hover) {
          .group:hover {
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          }
        }

        /* Reduced motion support */
        @media (prefers-reduced-motion: reduce) {
          * {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
          
          .group:hover {
            transform: none !important;
          }
        }

        /* High DPI displays */
        @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
          .group {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }
        }

        /* Container max-width adjustments */
        @media (min-width: 1536px) {
          .max-w-7xl {
            max-width: 1400px;
          }
        }

        /* Touch device optimizations */
        @media (max-width: 1023px) {
          button {
            min-height: 44px;
            touch-action: manipulation;
          }
        }

        /* Landscape mobile optimization */
        @media (max-width: 767px) and (orientation: landscape) {
          section {
            padding-top: 2rem;
            padding-bottom: 2rem;
          }
        }
      `}</style>
    </div>
  );
}