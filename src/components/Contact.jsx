import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: "",
  });
  const SEU_NUMERO = "5585998067348";

  const handleSubmit = (e) => {
    e.preventDefault();
    const texto = `Olá! Meu nome é ${formData.nome} (${formData.email}). %0A%0AMensagem: ${formData.mensagem}`;
    const url = `https://wa.me/${SEU_NUMERO}?text=${texto}`;
    window.open(url, "_blank");
  };

  return (
    <section id="contato" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Lado Esquerdo: Formulário com efeito de vidro */}
          <div className="lg:w-3/5 bg-white/5 backdrop-blur-sm border border-white/10 p-8 md:p-12 rounded-3xl shadow-2xl">
            <h2 className="text-3xl font-bold text-brand-white mb-8">
              Envie uma mensagem
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-brand-gray mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-brand-dark border border-white/10 text-brand-white focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all outline-none"
                    placeholder="Seu nome"
                    onChange={(e) =>
                      setFormData({ ...formData, nome: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-brand-gray mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-brand-dark border border-white/10 text-brand-white focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all outline-none"
                    placeholder="seu@email.com"
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-brand-gray mb-2">
                  Como podemos ajudar?
                </label>
                <textarea
                  rows="4"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-brand-dark border border-white/10 text-brand-white focus:border-brand-blue focus:ring-1 focus:ring-brand-blue transition-all outline-none resize-none"
                  placeholder="Descreva seu projeto..."
                  onChange={(e) =>
                    setFormData({ ...formData, mensagem: e.target.value })
                  }
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full md:w-auto bg-brand-blue hover:bg-blue-600 text-white font-bold py-4 px-10 rounded-lg flex items-center justify-center gap-2 transition-all transform hover:scale-105 cursor-pointer"
              >
                Enviar Mensagem <Send size={18} />
              </button>
            </form>
          </div>

          {/* Lado Direito: Info */}
          <div className="lg:w-2/5 flex flex-col justify-center">
            <h3 className="text-brand-blue font-bold uppercase tracking-widest mb-4">
              Contato Direto
            </h3>
            <h2 className="text-4xl font-bold text-brand-white mb-8">
              Vamos tirar sua ideia do papel?
            </h2>

            <div className="space-y-8 mb-12">
              {[
                {
                  icon: <Mail />,
                  label: "E-mail",
                  value: "contato@corelix.tech",
                },
                {
                  icon: <Phone />,
                  label: "Telefone",
                  value: "(85) 99999-9999",
                },
                {
                  icon: <MapPin />,
                  label: "Endereço",
                  value: "Av. Bezerra de Menezes, S/N - Fortaleza, CE",
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 group">
                  <div className="bg-brand-blue/10 p-3 rounded-lg text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-bold text-brand-white">{item.label}</p>
                    <p className="text-brand-gray">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={`https://wa.me/${SEU_NUMERO}`}
              target="_blank"
              className="group flex items-center justify-between bg-white/10 p-6 rounded-2xl hover:bg-brand-blue transition-all duration-300 border border-white/5"
            >
              <div className="text-brand-white">
                <p className="text-sm opacity-80">Atendimento imediato</p>
                <p className="text-xl font-bold">Falar com especialista</p>
              </div>
              <div className="bg-brand-white/20 p-3 rounded-full text-brand-white group-hover:bg-brand-white group-hover:text-brand-blue transition-all">
                <MessageSquare size={28} />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
