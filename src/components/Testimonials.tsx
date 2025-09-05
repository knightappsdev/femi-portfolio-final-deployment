import React, { useState, useEffect } from 'react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  testimonial: string;
}

const Testimonials: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO',
      company: 'TechStart Solutions',
      testimonial: 'Olufemi delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and technical expertise transformed our business operations completely.'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Marketing Director',
      company: 'Digital Dynamics',
      testimonial: 'The digital marketing campaign Olufemi created increased our online presence by 400%. His strategic approach and execution were flawless from start to finish.'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Founder',
      company: 'Creative Studio Pro',
      testimonial: 'Our brand identity redesign was absolutely stunning. Olufemi captured our vision perfectly and created a brand that truly represents our values and mission.'
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'CTO',
      company: 'FinTech Innovations',
      testimonial: 'The mobile banking app Olufemi developed is secure, user-friendly, and has received outstanding feedback from our customers. Exceptional work quality.'
    },
    {
      id: 5,
      name: 'Lisa Wang',
      role: 'Operations Manager',
      company: 'HealthCare Plus',
      testimonial: 'Our healthcare management system streamlined our operations significantly. Olufemi understood our complex requirements and delivered a perfect solution.'
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'Restaurant Owner',
      company: 'Gourmet Bistro',
      testimonial: 'The restaurant branding and website Olufemi created brought our vision to life. Our bookings increased by 60% within the first month of launch.'
    },
    {
      id: 7,
      name: 'Amanda Foster',
      role: 'Real Estate Broker',
      company: 'Prime Properties',
      testimonial: 'The real estate portal Olufemi built revolutionized how we showcase properties. The virtual tours and advanced search features are game-changers.'
    },
    {
      id: 8,
      name: 'Robert Kim',
      role: 'Fitness Entrepreneur',
      company: 'FitLife Gym',
      testimonial: 'The fitness app and branding package exceeded all expectations. Member engagement increased dramatically, and our brand now stands out in the market.'
    },
    {
      id: 9,
      name: 'Jennifer Martinez',
      role: 'E-learning Director',
      company: 'EduTech Academy',
      testimonial: 'Our learning management system transformed online education delivery. Students love the interactive features and intuitive design Olufemi created.'
    },
    {
      id: 10,
      name: 'Thomas Anderson',
      role: 'Startup Founder',
      company: 'InnovateTech',
      testimonial: 'From concept to launch, Olufemi guided our entire digital transformation. His expertise in both development and marketing made our startup successful.'
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 8 seconds
    window.setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 8000);
  };

  return (
    <section className="py-20 bg-dark-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-4">
            What Clients <span className="text-lime-400">Say</span>
          </h2>
          <p className="text-xl text-gray-400">
            Real feedback from satisfied clients who trusted me with their projects.
          </p>
        </div>

        {/* Simple Testimonial Display */}
        <div className="relative">
          <div className="bg-dark-800 rounded-2xl p-8 sm:p-12 border border-dark-700 text-center">
            {/* Quote Icon */}
            <div className="mb-6">
              <i className="bi bi-quote text-4xl text-lime-400/40"></i>
            </div>

            {/* Testimonial Text */}
            <blockquote className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 italic">
              "{testimonials[currentSlide].testimonial}"
            </blockquote>

            {/* Client Info */}
            <div>
              <h4 className="text-xl font-bold text-white mb-1">
                {testimonials[currentSlide].name}
              </h4>
              <p className="text-lime-400 font-medium">
                {testimonials[currentSlide].role}
              </p>
              <p className="text-gray-400">
                {testimonials[currentSlide].company}
              </p>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-dark-700 hover:bg-lime-500 text-gray-400 hover:text-dark-900 rounded-full transition-all duration-200 flex items-center justify-center"
            aria-label="Previous testimonial"
          >
            <i className="bi bi-chevron-left"></i>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-dark-700 hover:bg-lime-500 text-gray-400 hover:text-dark-900 rounded-full transition-all duration-200 flex items-center justify-center"
            aria-label="Next testimonial"
          >
            <i className="bi bi-chevron-right"></i>
          </button>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentSlide
                  ? 'bg-lime-400 w-6'
                  : 'bg-dark-600 hover:bg-dark-500'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="text-center mt-6">
          <span className="text-gray-500 text-sm">
            {currentSlide + 1} of {testimonials.length}
          </span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
