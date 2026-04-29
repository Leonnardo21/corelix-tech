import { handleSmoothScroll } from "../utils/scrollUtils";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero.jpg"
          className="w-full h-full object-cover"
          alt=""
          aria-hidden="true"
        />
        {/* Overlay usando sua cor Dark com opacidade para profundidade */}
        <div className="absolute inset-0 bg-brand-dark/80 z-10"></div>
      </div>

      {/* Conteúdo */}
      <div className="relative z-20 container mx-auto px-4 md:px-6 text-center text-brand-white mt-10 md:mt-0">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-4 md:mb-6 leading-tight">
          Transformamos ideias em <br />
          <span className="text-brand-blue">soluções digitais</span> de alto
          impacto
        </h1>

        {/* Subtítulo usando a cor Gray para um contraste mais suave que o branco puro */}
        <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl text-brand-gray mb-8 md:mb-10 max-w-2xl mx-auto">
          Desenvolvemos sistemas, aplicações web e mobile sob medida para
          impulsionar o crescimento do seu negócio.
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center w-full max-w-md sm:max-w-none mx-auto">
          {/* Botão Principal: Azul da marca */}
          <a
            href="#contato"
            onClick={(e) => handleSmoothScroll(e, "#contato")}
            className="bg-brand-blue hover:bg-blue-600 text-white px-8 py-4 rounded-md font-bold transition-all transform hover:scale-105 cursor-pointer w-full sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark"
          >
            Solicitar orçamento
          </a>

          {/* Botão Secundário: Outline branco */}
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center border-2 border-brand-white hover:bg-brand-white hover:text-brand-dark text-brand-white px-8 py-4 rounded-md font-bold transition-all cursor-pointer w-full sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-dark"
          >
            Fale com um especialista
            <span className="sr-only"> (abre em uma nova guia)</span>
          </a>
        </div>
      </div>

      {/* Divisor de Seção (Gradient Line) */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-linear-to-r from-transparent via-brand-blue/60 to-transparent"></div>
    </section>
  );
};

export default Hero;
