const Footer = () => {
  return (
    <footer className="bg-brand-black text-brand-white py-12 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-tight">
          Corelix Tech<span className="text-brand-blue">.</span>
        </div>

        {/* Copyright */}
        <p className="text-brand-gray text-sm text-center">
          © {new Date().getFullYear()} Corelix Tech. Todos os direitos
          reservados.
        </p>

        {/* Social */}
        <div className="flex gap-6">
          {["LinkedIn", "Instagram", "GitHub"].map((social) => (
            <a
              key={social}
              href="#"
              className="text-brand-gray hover:text-brand-blue transition-colors text-sm font-medium"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
