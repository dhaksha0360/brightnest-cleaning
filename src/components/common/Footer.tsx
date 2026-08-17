import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand column with icon */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <Image src="/brightnest-logo-blue-v2.png" alt="BrightNest Cleaning logo" width={112} height={112} className="h-28 w-28 object-contain mr-3 flex-shrink-0" />
              <h3 className="text-xl font-bold">BrightNest Cleaning</h3>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Professional cleaning services that exceed expectations. We specialize in residential, vacation rental, and commercial cleaning with eco-friendly products and meticulous attention to detail.
            </p>
          </div>

          {/* Quick Links column */}
          <div>
            <h4 className="text-lg font-semibold mb-4 relative pb-2">
              Quick Links
              <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-blue-500"></span>
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', id: 'hero' },
                { name: 'About', id: 'about' },
                { name: 'Services', id: 'services' },
                { name: 'Gallery', id: 'gallery' },
                { name: 'FAQ', id: 'FAQ' },
                { name: 'Reviews', id: 'testimonials' }
              ].map((link) => (
                <li key={link.id} className="flex items-start">
                  <svg className="w-4 h-4 text-blue-400 mt-1 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  <a
                    href={`#${link.id}`}
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer text-sm md:text-base"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info column */}
          <div>
            <h4 className="text-lg font-semibold mb-4 relative pb-2">
              Contact Info
              <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-blue-500"></span>
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg className="w-4 h-4 text-blue-400 mt-1 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-gray-400 text-sm">
                  BrightNest Cleaning Ltd<br />
                  Unit 1, Kensworth Gate, 200-204 High Street South,<br />
                  Dunstable, Bedfordshire,<br />
                  England. LU6 3HS
                </span>
              </li>
              <li className="flex items-start">
                <svg className="w-4 h-4 text-blue-400 mt-1 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="text-gray-400 text-sm">0208 064 0262</span>
              </li>
              <li className="flex items-start">
                <svg className="w-4 h-4 text-blue-400 mt-1 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="text-gray-400 text-sm">hello@brightnestcleaning.co.uk</span>
              </li>
            </ul>
          </div>

          {/* Social Links column */}
          <div>
            <h4 className="text-lg font-semibold mb-4 relative pb-2">
              Follow Us
              <span className="absolute bottom-0 left-0 w-10 h-0.5 bg-blue-500"></span>
            </h4>
            <p className="text-gray-400 text-sm mb-6">
              Stay connected with us on social media for cleaning tips, special offers, and updates.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a href="https://www.instagram.com/brightnestcleaning/" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7.75 2C4.678 2 2 4.678 2 7.75v8.5C2 19.322 4.678 22 7.75 22h8.5C19.322 22 22 19.322 22 16.25v-8.5C22 4.678 19.322 2 16.25 2h-8.5zm0 1.5h8.5c2.064 0 3.75 1.686 3.75 3.75v8.5c0 2.064-1.686 3.75-3.75 3.75h-8.5c-2.064 0-3.75-1.686-3.75-3.75v-8.5c0-2.064 1.686-3.75 3.75-3.75zm4.25 3a5.25 5.25 0 100 10.5 5.25 5.25 0 000-10.5zm0 1.5a3.75 3.75 0 110 7.5 3.75 3.75 0 010-7.5zm4.875-.875a1.125 1.125 0 11-2.25 0 1.125 1.125 0 012.25 0z"/>
  </svg>
  <span className="text-sm md:text-base">Instagram</span>
</a>
              
              <a href="https://x.com/brightnestclean" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-white transition-colors" aria-label="X (Twitter)">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0022.4.36a10.86 10.86 0 01-3.44 1.31A4.52 4.52 0 0016.88 0c-2.5 0-4.5 2.03-4.5 4.53 0 .36.04.71.12 1.05A12.94 12.94 0 013 1.65a4.49 4.49 0 001.39 6.04A4.48 4.48 0 012 7.13v.06c0 2.21 1.57 4.05 3.66 4.47a4.52 4.52 0 01-2.04.08c.57 1.78 2.23 3.08 4.2 3.12A9.05 9.05 0 012 19.54a12.8 12.8 0 006.92 2.03c8.3 0 12.84-6.88 12.84-12.85 0-.2 0-.42-.02-.63A9.18 9.18 0 0024 4.56a9.16 9.16 0 01-2.63.72A4.48 4.48 0 0023 3z"/>
                </svg>
                <span className="text-sm md:text-base">Twitter</span>
              </a>

              <a href="https://www.facebook.com/brightnestcleaning/" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.657-4.788 1.325 0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 0-1.794.715-1.794 1.763v2.312h3.587l-.467 3.622h-3.12V24h6.116C23.407 24 24 23.407 24 22.674V1.326C24 .593 23.407 0 22.675 0z"/>
                </svg>
                <span className="text-sm md:text-base">Facebook</span>
              </a>

              <a href="https://www.linkedin.com/company/brightnest-cleaning" target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z"/>
                </svg>
                <span className="text-sm md:text-base">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-center items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2026 BrightNest Cleaning. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
