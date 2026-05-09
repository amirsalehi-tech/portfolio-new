import {useState} from "react";
import TestimonialCard from "./testimonialCard";
import ArrowNavigation from "./ArrowNavigation";
import CompanyLogo from "./CompanyLogo";
import testimonials from "../../data/testimonials";
import companyLogos from "../../data/companyLogos";

const RecommendationSection = () => {
  const [current, setCurrent] = useState(0);
  const testimonial = testimonials[current];

  // Function to go to the previous (loop to last if at beginning)
  const prev = () =>
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));

  const next = () =>
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  return (
    <section className="min-h-screen py-20 px-4 bg-gray-100 dark:bg-gray-900 text-center">
      <h2 className="text-3xl font-semibold text-gray-800 dark:text-white">
        Testimonials
      </h2>
      <h3 className="mb-16 text-4xl font-bold text-blue-600 dark:text-blue-400">
        What People say
      </h3>

      {/* Recommendation Section */}
      <TestimonialCard testimonial={testimonial} />

      {/* Navigation Arrows */}
      <ArrowNavigation prev={prev} next={next} />

      {/* Company Logos */}
      <div className="flex flex-wrap gap-10 justify-center mt-16">
        {companyLogos.map((logo, idx) => (
          <CompanyLogo key={idx} logo={logo} idx={idx} />
        ))}
      </div>
    </section>
  );
};

export default RecommendationSection;
