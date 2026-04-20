import { useState } from "react";
import { CheckCircle2, MapPin, Mail, Phone } from "lucide-react";
import siteData from "@/data/siteData.json";

export default function Contact() {
  const { title, subtitle, successMessage, fields } = siteData.contact;
  const { states } = siteData;
  const { phone, email, address } = siteData.footer.contactInfo;

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Hide success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
    // Reset form
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="section-container bg-white">
      <div className="flex flex-col items-center text-center gap-4 mb-12">
        <h2 className="text-secondary">{title}</h2>
        <p className="text-gray-600 max-w-2xl text-lg">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 w-full max-w-6xl mx-auto">
        {/* Contact Info */}
        <div className="flex flex-col gap-8 bg-green-50/50 p-8 rounded-2xl border border-gray-100">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Informações de Contato
          </h3>
          <div className="flex items-start gap-4 text-gray-700">
            <Phone className="w-6 h-6 text-primary shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Telefone</p>
              <p>{phone}</p>
            </div>
          </div>
          <div className="flex items-start gap-4 text-gray-700">
            <Mail className="w-6 h-6 text-primary shrink-0" />
            <div>
              <p className="font-medium text-gray-900">E-mail</p>
              <p>{email}</p>
            </div>
          </div>
          <div className="flex items-start gap-4 text-gray-700">
            <MapPin className="w-6 h-6 text-primary shrink-0" />
            <div>
              <p className="font-medium text-gray-900">Endereço</p>
              <p>{address}</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="col-span-1 lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center text-center h-full gap-4 animate-in fade-in zoom-in duration-300 min-h-[300px]">
              <CheckCircle2 className="w-16 h-16 text-primary" />
              <h3 className="text-2xl font-semibold text-gray-900">Sucesso!</h3>
              <p className="text-gray-600 text-lg">{successMessage}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nome */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">
                    {fields.name} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="Seu nome completo"
                  />
                </div>

                {/* E-mail */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">
                    {fields.email} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="seu.email@exemplo.com"
                  />
                </div>

                {/* Cidade */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="city" className="text-sm font-medium text-gray-700">
                    {fields.city} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    required
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="Sua cidade"
                  />
                </div>

                {/* Estado */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="state" className="text-sm font-medium text-gray-700">
                    {fields.state} <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="state"
                    name="state"
                    required
                    defaultValue=""
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none"
                  >
                    <option value="" disabled>
                      Selecione...
                    </option>
                    {states.map((state) => (
                      <option key={state} value={state}>
                         {state}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button type="submit" className="btn-primary w-full md:w-auto px-8">
                  Enviar Mensagem
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
