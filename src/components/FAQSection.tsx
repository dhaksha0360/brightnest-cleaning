// components/ProcessSection.tsx
"use client"

import { useState } from "react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function FAQSection() {
  const [openItem, setOpenItem] = useState<string | null>(null)

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            Find answers to common questions about our cleaning services and booking process.
          </p>
        </div>
        
        <Accordion 
          type="single" 
          collapsible 
          value={openItem || undefined}
          onValueChange={setOpenItem}
          className="w-full max-w-3xl mx-auto space-y-4"
        >
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all">
            <AccordionItem value="item-1" className="border-0">
              <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-700 font-bold">1</span>
                  </div>
                  <span className="font-semibold text-gray-900">How do I book a cleaning service?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4 pt-2">
                <div className="pl-12 text-gray-700">
                  Choose your service and schedule at your convenience through our easy online booking system. 
                  Simply select the service type, date, and time that works best for you.
                </div>
              </AccordionContent>
            </AccordionItem>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all">
            <AccordionItem value="item-2" className="border-0">
              <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-700 font-bold">2</span>
                  </div>
                  <span className="font-semibold text-gray-900">What should I expect during the cleaning?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4 pt-2">
                <div className="pl-12 text-gray-700">
                  Our professional team arrives on time, fully equipped with all necessary supplies and tools. 
                  We&apos;ll work efficiently to clean your space according to the service you&apos;ve selected.
                </div>
              </AccordionContent>
            </AccordionItem>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all">
            <AccordionItem value="item-3" className="border-0">
              <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-700 font-bold">3</span>
                  </div>
                  <span className="font-semibold text-gray-900">What happens after the cleaning is complete?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4 pt-2">
                <div className="pl-12 text-gray-700">
                  Once we&apos;re finished, you can relax in your spotless property and enjoy the fresh, 
                  clean environment we&apos;ve created. We ensure everything meets your satisfaction before we leave.
                </div>
              </AccordionContent>
            </AccordionItem>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all">
            <AccordionItem value="item-4" className="border-0">
              <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-700 font-bold">4</span>
                  </div>
                  <span className="font-semibold text-gray-900">What cleaning supplies do you use?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4 pt-2">
                <div className="pl-12 text-gray-700">
                  We use professional-grade, eco-friendly cleaning products that are effective yet safe for 
                  your family and pets. If you have specific product preferences, please let us know in advance.
                </div>
              </AccordionContent>
            </AccordionItem>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all">
            <AccordionItem value="item-5" className="border-0">
              <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-700 font-bold">5</span>
                  </div>
                  <span className="font-semibold text-gray-900">Can I reschedule or cancel my appointment?</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-4 pt-2">
                <div className="pl-12 text-gray-700">
                  Yes, you can reschedule or cancel your appointment up to 24 hours in advance at no charge. 
                  Please contact us through your account portal or by calling our customer service line.
                </div>
              </AccordionContent>
            </AccordionItem>
          </div>
        </Accordion>
      </div>
    </section>
  );
}