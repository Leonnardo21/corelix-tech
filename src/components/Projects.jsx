const Projects = () => {
  const meusProjetos = [
    {
      img: "ecommerce.jpg",
      title: "Plataforma E-commerce",
      category: "Web Development",
      link: "#",
    },
    {
      img: "logistica.jpg",
      title: "App de Logística",
      category: "Mobile App",
      link: "#",
    },
    {
      img: "dashboard.jpg",
      title: "Dashboard Financeiro",
      category: "UI/UX Design",
      link: "#",
    },
  ];

  return (
    <section id="projetos" className="relative py-20 md:py-24 bg-brand-dark">
      <div className="container mx-auto px-4 md:px-6">
        {/* Cabeçalho da Seção */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-4 md:gap-6">
          <div className="max-w-xl">
            <h3 className="text-brand-blue font-bold uppercase tracking-wider md:tracking-widest mb-2 text-sm md:text-base">
              Portfólio
            </h3>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-white leading-tight">
              Projetos que impulsionam negócios.
            </h2>
          </div>
          {/* Botão lateral opcional */}
          <button className="text-brand-gray hover:text-brand-blue font-medium transition-colors cursor-pointer hidden md:block">
            Ver todos os projetos →
          </button>
        </div>

        {/* Grid de Projetos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {meusProjetos.map((proj, index) => (
            <div key={index} className="group cursor-pointer">
              {/* Container da Imagem com Glassmorphism suave no hover */}
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video border border-white/5">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay de cor da marca no hover */}
                <div className="absolute inset-0 bg-brand-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Informações */}
              <p className="text-brand-blue text-sm font-bold mb-2 uppercase tracking-tighter">
                {proj.category}
              </p>
              <h4 className="text-2xl font-bold text-brand-white mb-4 group-hover:text-brand-blue transition-colors duration-300">
                {proj.title}
              </h4>
            </div>
          ))}
        </div>
      </div>

      {/* Divisor de Seção (Gradient Line) */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-brand-blue/60 to-transparent"></div>
    </section>
  );
};

export default Projects;
