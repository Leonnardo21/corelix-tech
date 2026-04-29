import { Monitor, Smartphone, Globe, Cpu, Cog } from "lucide-react";

const Services = () => {
  const listaServicos = [
    {
      icon: <Monitor size={40} />,
      title: "Desenvolvimento Desktop",
      desc: "Soluções personalizadas para automatizar processos e melhorar a gestão do seu negócio.",
    },
    {
      icon: <Globe size={40} />,
      title: "Desenvolvimento Web",
      desc: "Criamos sites e sistemas web modernos, rápidos e responsivos, focados em performance e experiência do usuário.",
    },
    {
      icon: <Smartphone size={40} />,
      title: "Mobile",
      desc: "Aplicações para Android e iOS com foco em usabilidade, desempenho e escalabilidade.",
    },
    {
      icon: <Cpu size={40} />,
      title: "APIs e Integrações",
      desc: "Integramos sistemas e desenvolvemos APIs seguras e eficientes para conectar suas soluções.",
    },
    {
      icon: <Cog size={40} />,
      title: "Manutenção e Suporte",
      desc: "Acompanhamento contínuo para garantir estabilidade, segurança e evolução do seu sistema.",
    },
  ];

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-title"
      className="relative py-20 md:py-24 bg-[#2F3542]"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <span className="block text-brand-blue font-bold uppercase tracking-wider md:tracking-widest mb-2 text-sm md:text-base">
            O que fazemos
          </span>
          <h2
            id="servicos-title"
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-white"
          >
            Soluções Completas em Tecnologia
          </h2>
        </div>

        {/* Grid Container */}
        <div className="flex flex-wrap justify-center gap-8">
          {listaServicos.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl shadow-2xl hover:bg-brand-blue/10 hover:border-brand-blue/50 hover:-translate-y-2 transition-all duration-300 w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.33%-1.5rem)] max-w-sm flex flex-col items-start group"
            >
              {/* Ícone com destaque */}
              <div
                className="text-brand-blue mb-6 p-3 bg-brand-blue/10 rounded-lg group-hover:scale-110 transition-transform"
                aria-hidden="true"
              >
                {item.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-3">
                {item.title}
              </h3>

              {/* Texto em cinza claro para melhor leitura sobre fundo escuro */}
              <p className="text-brand-gray/90 mb-6 grow leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Divisor de Seção (Gradient Line) */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-brand-blue/60 to-transparent"></div>
    </section>
  );
};

export default Services;
