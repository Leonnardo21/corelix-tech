const About = () => {
  return (
    <section
      id="sobre"
      className="relative py-20 md:py-24 bg-[#2F3542] w-full min-h-screen flex items-center justify-center"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-12 pt-10 md:pt-0">
          {/* Coluna da Esquerda: Texto */}
          <div className="lg:w-1/2">
            <h3 className="text-white font-bold uppercase tracking-wider mb-2">
              Nossa História
            </h3>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-blue mb-4 md:mb-6">
              Transformando ideias em soluções digitais de alto impacto.
            </h2>

            <div className="space-y-4 text-white/80 leading-relaxed text-base md:text-lg">
              <p>
                Na Corelix Tech, somos especialistas em transformar desafios em
                soluções tecnológicas eficientes. Atuamos no desenvolvimento de
                software sob medida, criando sistemas modernos, escaláveis e
                alinhados às necessidades de cada cliente.
              </p>
              <p>
                Nosso foco é entregar qualidade, performance e inovação,
                ajudando empresas a otimizarem processos, reduzirem custos e
                crescerem de forma sustentável.
              </p>
              <p>
                Com uma abordagem centrada no cliente, trabalhamos lado a lado
                para entender cada projeto e garantir resultados reais.
              </p>
            </div>
          </div>

          {/* Coluna da Direita: Imagem */}
          <div className="lg:w-1/2 relative">
            {/* Detalhe estético atrás da imagem */}
            <div className="absolute -top-4 -right-4 w-full h-full border-2 border-brand-lightGray rounded-lg -z-10 hidden sm:block"></div>

            <img
              src="/about-image.jpg" // Lembre-se de remover o /public/ aqui também
              alt="Ambiente da empresa ou equipe trabalhando"
              className="rounded-lg shadow-xl w-full h-64 sm:h-80 md:h-96 lg:h-112.5 object-cover"
            />

            {/* Card de Experiência com Transparência e Blur */}
            <div className="absolute -bottom-6 right-4 sm:right-10 md:bottom-6 md:-left-6 md:right-auto bg-brand-dark/90 backdrop-blur-md text-white p-4 md:p-6 rounded-lg shadow-lg border border-white/10 flex flex-col items-center">
              <span className="text-2xl md:text-3xl font-bold text-brand-blue">
                2+
              </span>
              <p className="text-xs md:text-sm font-medium opacity-90 whitespace-nowrap">
                Anos de Experiência
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Divisor de Seção (Gradient Line) */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-brand-blue/60 to-transparent"></div>
    </section>
  );
};

export default About;
