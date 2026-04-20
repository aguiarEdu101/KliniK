import { Star } from "lucide-react";
import siteData from "@/data/siteData.json";
import { cn } from "@/lib/utils";

export default function Testimonials() {
  const { title, items } = siteData.testimonials;

  return (
    <section id="testimonials" className="section-container bg-white">
      <div className="flex flex-col items-center text-center gap-12">
        <h2 className="text-secondary">{title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {items.map((testimonial, index) => {
            const initials = testimonial.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .substring(0, 2);

            return (
              <div
                key={index}
                className="flex flex-col gap-6 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Rating */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-5 h-5",
                        i < testimonial.rating
                          ? "fill-accent text-accent"
                          : "fill-gray-200 text-gray-200"
                      )}
                    />
                  ))}
                </div>

                {/* Text */}
                <p className="text-gray-700 italic text-lg leading-relaxed flex-grow">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 mt-4 pt-6 border-t border-gray-50">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                    {initials}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">Paciente verificado</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
