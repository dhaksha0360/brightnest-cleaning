// components/AboutSection.tsx
// components/AboutSection.tsx
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Left Column - Stats Text Only */}
          <div className="flex flex-col justify-center space-y-8 h-full">
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">10+</div>
              <div className="text-lg font-semibold text-gray-700">Years of Experience</div>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">7-Day</div>
              <div className="text-lg font-semibold text-gray-700">Availability</div>
            </div>

            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">20%</div>
              <div className="text-lg font-semibold text-gray-700">More Bookings</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-lg font-semibold text-gray-700">Client Satisfaction</div>
            </div>
          </div>

          {/* Middle Column - Image */}
          <div className="relative h-full flex items-center">
            {/* Spinning circle positioned at top-left corner */}
            <div className="absolute -top-5 -left-5 w-20 h-20 bg-black  text-white rounded-full shadow-lg flex items-center justify-center animate-spin z-10" style={{animationDuration: '8s'}}>
              <svg className="w-16 h-16" viewBox="0 0 100 100">
                <defs>
                  <path
                    id="circle"
                    d="M 50, 50
                       m -35, 0
                       a 35,35 0 1,1 70,0
                       a 35,35 0 1,1 -70,0"
                  />
                </defs>
                <text className="text-xs font-bold fill-current">
                  <textPath href="#circle" startOffset="0%">
                    BRIGHTNEST CLEANING • BRIGHTNEST CLEANING • 
                  </textPath>
                </text>
              </svg>
            </div>
            
            <div className="w-full h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl relative">
              <Image
                src="/4.jpg"
                alt="Professional cleaner at work"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6 h-full flex flex-col justify-center">
            <div>
              <span className="text-blue-600 font-semibold tracking-wide text-sm uppercase">ABOUT US</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
                Experience Airbnb Cleaning at its Finest
              </h2>
              <p className="text-gray-600 leading-relaxed">
                At BrightNest Cleaning, we understand that first impressions matter.
                Our exceptional cleaning services are designed to leave a lasting impact on your guests.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 py-4">
              <div className="flex items-center">
                <div className="bg-blue-100 p-2 rounded-full mr-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-gray-700 text-sm">Elevated Guest Experience</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-100 p-2 rounded-full mr-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-gray-700 text-sm">Effortless Booking</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-100 p-2 rounded-full mr-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-gray-700 text-sm">Unparalleled Services</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-100 p-2 rounded-full mr-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-gray-700 text-sm">Setting Standards</span>
              </div>
            </div>

            <Link href="#services" passHref>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-full font-semibold transition-all duration-300 transform hover:-translate-y-1 mt-4">
                Discover Our Services →
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
