//contactSection.tsx
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    serviceType: "",
    propertySize: "",
    details: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors(prev => ({
        ...prev,
        [e.target.name]: ""
      }));
    }
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user selects an option
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.serviceType) {
      newErrors.serviceType = "Please select a service type";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Show error toast for validation failures (pastel red)
      toast.error("Please fill in all required fields correctly", {
        position: "top-right",
        style: {
          background: '#fecaca', // pastel red
          color: '#7f1d1d', // dark red text
          border: '1px solid #fca5a5'
        }
      });
      return;
    }

    setIsSubmitting(true);
    
    // Show loading toast
    const toastId = toast.loading("Submitting your request...", {
      position: "top-right"
    });

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/cleaning-quote`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        // Update loading toast to success (pastel green)
        toast.success("Thank you for your inquiry! We'll respond within 24 hours.", { 
          id: toastId,
          position: "top-right",
          style: {
            background: '#bbf7d0', // pastel green
            color: '#166534', // dark green text
            border: '1px solid #86efac'
          }
        });
        
        // Reset form
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          serviceType: "",
          propertySize: "",
          details: ""
        });
      } else {
        // Handle validation errors from backend
        if (data.errors) {
          setErrors(data.errors);
          // Show warning toast for backend validation errors (pastel orange)
          toast.warning("Please check your form entries and try again.", { 
            id : toastId,
            position: "top-right",
            style: {
              background: '#fed7aa', // pastel orange
              color: '#9a3412', // dark orange text
              border: '1px solid #fdba74'
            }
          });
        } else {
          // Show error toast for other backend errors (pastel red)
          toast.error("There was an error submitting your request. Please try again.", { 
            id: toastId,
            position: "top-right",
            style: {
              background: '#fecaca', // pastel red
              color: '#7f1d1d', // dark red text
              border: '1px solid #fca5a5'
            }
          });
        }
      }
    } catch (error) {
      console.error('Error:', error);
      // Update loading toast to error (pastel red)
      toast.error("There was a network error. Please check your connection and try again.", { 
        id: toastId,
        position: "top-right",
        style: {
          background: '#fecaca', // pastel red
          color: '#7f1d1d', // dark red text
          border: '1px solid #fca5a5'
        }
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20" id="contact">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Left side - Heading and description */}
          <div className="space-y-6 flex flex-col justify-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Get Your Free Quote</h2>
              <p className="text-gray-600 text-lg">
                Ready to experience the BrightNest Cleaning difference? Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-8 mt-8">
              <div>
                <div className="space-y-6">
                  {/* Contact Item */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Call Us</h4>
                      <p className="text-gray-700 text-lg font-medium">0208 064 0262</p>
                      <p className="text-sm text-gray-600">Call Us Now</p>
                    </div>
                  </div>

                  {/* Contact Item */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Email Us</h4>
                      <p className="text-gray-700 text-lg font-medium">hello@brightnestcleaning.co.uk</p>
                      <p className="text-sm text-gray-600">We respond within 24 hours</p>
                    </div>
                  </div>

                  {/* Contact Item */}
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Our Address</h4>
                      <p className="text-gray-700 text-lg font-medium">Unit 1, Kensworth Gate</p>
                      <p className="text-gray-700">200-204 High Street South</p>
                      <p className="text-gray-700">Dunstable, Bedfordshire</p>
                      <p className="text-gray-700">England, LU6 3HS</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Section - RIGHT side */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 h-fit">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">
                    First Name 
                  </label>
                  <Input
                    id="firstName"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleChange}
                    className={`border-gray-300 focus:border-blue-500 focus:ring-blue-500 ${
                      errors.firstName ? 'border-red-500' : ''
                    }`}
                    disabled={isSubmitting}
                  />
                  {errors.firstName && (
                    <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">
                    Last Name 
                  </label>
                  <Input
                    id="lastName"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleChange}
                    className={`border-gray-300 focus:border-blue-500 focus:ring-blue-500 ${
                      errors.lastName ? 'border-red-500' : ''
                    }`}
                    disabled={isSubmitting}
                  />
                  {errors.lastName && (
                    <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                    Email Address 
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={`border-gray-300 focus:border-blue-500 focus:ring-blue-500 ${
                      errors.email ? 'border-red-500' : ''
                    }`}
                    disabled={isSubmitting}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Service Type and Property Size in one line */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="serviceType" className="block text-sm font-medium text-gray-700">
                    Service Type 
                  </label>
                  <Select
                    value={formData.serviceType}
                    onValueChange={(value) => handleSelectChange("serviceType", value)}
                    required
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className={`w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 ${
                      errors.serviceType ? 'border-red-500' : ''
                    }`}>
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="airbnb">Airbnb Cleaning</SelectItem>
                      <SelectItem value="regular">Regular Cleaning</SelectItem>
                      <SelectItem value="deep">Deep Cleaning</SelectItem>
                      <SelectItem value="commercial">Commercial Cleaning</SelectItem>
                      <SelectItem value="carpet">Carpet Cleaning</SelectItem>
                      <SelectItem value="other">Other Services</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.serviceType && (
                    <p className="text-red-500 text-sm mt-1">{errors.serviceType}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label htmlFor="propertySize" className="block text-sm font-medium text-gray-700">
                    Property Size
                  </label>
                  <Select
                    value={formData.propertySize}
                    onValueChange={(value) => handleSelectChange("propertySize", value)}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className="w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                      <SelectValue placeholder="Select size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="studio">Studio (under 500 sq ft)</SelectItem>
                      <SelectItem value="1bed">1 Bedroom (500-750 sq ft)</SelectItem>
                      <SelectItem value="2bed">2 Bedroom (750-1000 sq ft)</SelectItem>
                      <SelectItem value="3bed">3 Bedroom (1000-1500 sq ft)</SelectItem>
                      <SelectItem value="4bed">4+ Bedroom (1500+ sq ft)</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="details" className="block text-sm font-medium text-gray-700">
                  Additional Details
                </label>
                <Textarea
                  id="details"
                  name="details"
                  rows={6}
                  value={formData.details}
                  onChange={handleChange}
                  className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                  disabled={isSubmitting}
                  placeholder="Tell us about your specific cleaning needs, preferred schedule, or any special requirements..."
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  'Get Your Free Quote'
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
