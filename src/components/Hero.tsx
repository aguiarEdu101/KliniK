import siteData from "@/data/siteData.json";

export default function Hero() {
  const { headline, subheadline, ctaText, ctaHref } = siteData.hero;

  return (
    <section
      id="hero"
      className="section-container min-h-[calc(100vh-5rem)] flex items-center bg-gradient-to-br from-white via-white to-green-50 overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
        {/* Text Content */}
        <div className="flex flex-col gap-6 text-center lg:text-left z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
            {headline.split(" ").map((word, i) =>
              word.toLowerCase() === "médica" || word.toLowerCase() === "facilidade" ? (
                <span key={i} className="text-primary">
                  {word}{" "}
                </span>
              ) : (
                <span key={i}>{word} </span>
              )
            )}
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
            {subheadline}
          </p>
          <div className="flex justify-center lg:justify-start pt-4">
            <a
              href={ctaHref}
              className="btn-primary text-lg px-8 py-4 w-full sm:w-auto shadow-xl shadow-primary/20 hover:-translate-y-1 transition-transform"
            >
              {ctaText}
            </a>
          </div>
        </div>

        {/* Image Content */}
        <div className="relative w-full max-w-lg mx-auto lg:max-w-none flex justify-center z-10">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-info/20 rounded-full blur-3xl" />
          <img
            src="/images/hero.png"
            alt="Ilustração de agendamento médico"
            className="w-full h-auto object-contain relative z-10 drop-shadow-2xl animate-in fade-in zoom-in duration-1000"
            width={600}
            height={600}
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
