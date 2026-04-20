import { Search, CalendarDays, CheckCircle } from "lucide-react";
import siteData from "@/data/siteData.json";

const icons = {
  Search,
  CalendarDays,
  CheckCircle,
};

export default function HowItWorks() {
  const { title, steps } = siteData.howItWorks;

  return (
    <section id="how-it-works" className="section-container bg-green-50/50">
      <div className="flex flex-col items-center text-center gap-12">
        <h2 className="text-secondary">{title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
          {steps.map((step, index) => {
            const IconComponent = icons[step.icon as keyof typeof icons];

            return (
              <div
                key={index}
                className="flex flex-col items-center gap-6 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 -right-4 w-10 h-10 bg-accent text-accent-foreground font-bold rounded-full flex items-center justify-center text-lg shadow-sm">
                  {index + 1}
                </div>

                {/* Icon Container */}
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  {IconComponent && <IconComponent className="w-10 h-10" />}
                </div>

                <div className="flex flex-col gap-3">
                  <h3 className="text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
