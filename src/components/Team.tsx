import siteData from "@/data/siteData.json";

export default function Team() {
  const { title, members } = siteData.team;

  return (
    <section id="team" className="section-container bg-gray-50">
      <div className="flex flex-col items-center text-center gap-12">
        <h2 className="text-secondary">{title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {members.map((member, index) => (
            <div
              key={index}
              className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-72 w-full overflow-hidden bg-gray-100">
                <img
                  src={member.image}
                  alt={`Foto do(a) ${member.name}`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col gap-2 flex-grow text-left">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <p className="font-medium text-accent bg-accent/10 px-3 py-1 rounded-full w-fit text-sm">
                  {member.role}
                </p>
                <p className="mt-2 text-gray-600 leading-relaxed text-sm flex-grow">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
