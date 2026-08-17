// components/ImageGallery.tsx
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Image {
  id: number;
  src: string;
  alt: string;
}

const ImageGallery = () => {
  const [currentBentoIndex, setBentoIndex] = useState(0);

  // All 28 images from public folder
  const allImages: Image[] = Array.from({ length: 28 }, (_, i) => ({
    id: i + 1,
    src: `/portfolio/${i + 1}.jpg`,
    alt: `Gallery Image ${i + 1}`,
  }));

  // Create groups of 7 images for bento layout
  const imagesPerGroup = 7;
  const bentoGroups: Image[][] = [];
  for (let i = 0; i < allImages.length; i += imagesPerGroup) {
    const group = allImages.slice(i, i + imagesPerGroup);
    bentoGroups.push(group);
  }

  const nextBentoSlide = () => {
    setBentoIndex((prevIndex) => 
      prevIndex === bentoGroups.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevBentoSlide = () => {
    setBentoIndex((prevIndex) => 
      prevIndex === 0 ? bentoGroups.length - 1 : prevIndex - 1
    );
  };

  const currentBentoImages = bentoGroups[currentBentoIndex] || [];

  interface BentoImageSlotProps {
    image: Image;
    className: string;
  }

  const BentoImageSlot = ({ image, className }: BentoImageSlotProps) => {
    const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
      const target = e.target as HTMLImageElement;
      target.style.display = 'none';
      const parent = target.parentElement;
      if (parent) {
        parent.classList.add('bg-white');
      }
    };

    return (
      <div className={`${className} relative overflow-hidden rounded-lg bg-white border border-blue-600/20`}>
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={handleImageError}
        />
      </div>
    );
  };

  return (
    <section id="gallery" className="w-full py-12 md:py-16 bg-white">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-center mb-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-black mb-3">
            Visual Gallery
          </h2>
          <p className="mt-2 max-w-xl text-black/70 text-base md:text-lg">
            Discover our curated collection of stunning visuals and creative masterpieces
          </p>
        </div>
        
        {/* Bento Grid Layout - Reduced Size */}
        <div className="relative mb-4">
          <div className="grid grid-cols-4 grid-rows-2 gap-2 md:gap-3 h-[300px] md:h-[400px] lg:h-[450px] transition-all duration-500 ease-in-out">
            
            {/* Large featured image - 2x2 grid */}
            {currentBentoImages[0] && (
              <BentoImageSlot 
                image={currentBentoImages[0]}
                className="col-span-2 row-span-2"
              />
            )}
            
            {/* Top right - tall image */}
            {currentBentoImages[1] && (
              <BentoImageSlot 
                image={currentBentoImages[1]}
                className="col-span-1 row-span-2"
              />
            )}
            
            {/* Top far right */}
            {currentBentoImages[2] && (
              <BentoImageSlot 
                image={currentBentoImages[2]}
                className="col-span-1 row-span-1"
              />
            )}
            
            {/* Bottom far right */}
            {currentBentoImages[3] && (
              <BentoImageSlot 
                image={currentBentoImages[3]}
                className="col-span-1 row-span-1"
              />
            )}
          </div>
          
          {/* Second row of bento grid - Reduced Size */}
          <div className="grid grid-cols-4 gap-2 md:gap-3 h-[120px] md:h-[150px] lg:h-[180px] mt-2 md:mt-3">
            {currentBentoImages[4] && (
              <BentoImageSlot 
                image={currentBentoImages[4]}
                className="col-span-1"
              />
            )}
            {currentBentoImages[5] && (
              <BentoImageSlot 
                image={currentBentoImages[5]}
                className="col-span-1"
              />
            )}
            {currentBentoImages[6] && (
              <BentoImageSlot 
                image={currentBentoImages[6]}
                className="col-span-2"
              />
            )}
          </div>
          
          {/* Navigation buttons */}
          {bentoGroups.length > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-white rounded-full shadow-lg h-10 w-10 z-20 border border-blue-600/30 hover:bg-blue-600 hover:text-white transition-all duration-200"
                onClick={prevBentoSlide}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-white rounded-full shadow-lg h-10 w-10 z-20 border border-blue-600/30 hover:bg-blue-600 hover:text-white transition-all duration-200"
                onClick={nextBentoSlide}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </>
          )}
        </div>

        {/* Indicators */}
        {bentoGroups.length > 1 && (
          <div className="flex justify-center items-center mb-4 space-x-2">
            {bentoGroups.map((_, index) => (
              <button
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentBentoIndex 
                    ? 'w-8 bg-blue-600' 
                    : 'w-2 bg-black/30'
                }`}
                onClick={() => setBentoIndex(index)}
                aria-label={`View image set ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Image counter with progress */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-3 bg-white border border-blue-600/20 rounded-full px-4 py-2">
            <span className="text-sm font-medium text-black/80">
              {currentBentoIndex * imagesPerGroup + 1}-{Math.min((currentBentoIndex + 1) * imagesPerGroup, allImages.length)} of {allImages.length}
            </span>
            <div className="w-16 h-1 bg-black/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 transition-all duration-500"
                style={{ width: `${((currentBentoIndex + 1) / bentoGroups.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;