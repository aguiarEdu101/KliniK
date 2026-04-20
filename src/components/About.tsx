import { CheckCircle2 } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function About() {
  const { title, paragraphs, services } = siteData.about;

  return (
    <section id="about" className="section-container bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Image Content */}
        <div className="order-2 lg:order-1 relative flex justify-center">
          <div className="absolute inset-0 bg-secondary/10 rounded-[3rem] rotate-3 scale-105" />
          <img
            src="/images/about.png"
            alt="Ilustração de cuidado médico"
            className="relative z-10 w-full max-w-md h-auto object-contain rounded-2xl drop-shadow-xl"
            width={500}
            height={500}
            loading="lazy"
          />
        </div>

        {/* Text Content */}
        <div className="order-1 lg:order-2 flex flex-col gap-6">
          <h2 className="text-secondary">{title}</h2>
          
          <div className="flex flex-col gap-4 text-gray-600 text-lg">
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {services.map((service, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                <span className="text-gray-700 font-medium">{service}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
