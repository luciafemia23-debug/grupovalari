import { Facebook, Instagram, Youtube } from "lucide-react";

const socials = [
  { name: "Facebook", url: "https://www.facebook.com/valari.arivalsar/", Icon: Facebook },
  { name: "Instagram", url: "https://www.instagram.com/grupo_valari", Icon: Instagram },
  { name: "YouTube", url: "https://www.youtube.com/@arivalsar-grupovalari-2607", Icon: Youtube },
];

const HeroSection = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Layers */}
      <div className="absolute inset-0 bg-flamenco-black" />
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30" 
        style={{ backgroundImage: `url('/images/inicio.jpeg')` }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-flamenco-ivory mb-6 animate-fade-in">
          Asociación <br className="md:hidden" /> Ari Val Sar
        </h1>
        <p className="text-flamenco-ivory/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium leading-relaxed animate-fade-in" style={{ animationDelay: "0.3s" }}>
          Bienvenidos a nuestro <br className="md:hidden" /> rinconcito andaluz
        </p>
        <div className="flex justify-center animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
          <button
            onClick={() => scrollTo("#contacto")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 text-sm uppercase tracking-widest font-semibold rounded-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
          >
            Contactar
          </button>
        </div>

        <div
          className="flex justify-center gap-4 mt-8 animate-fade-in-up"
          style={{ animationDelay: "0.7s" }}
        >
          {socials.map(({ name, url, Icon }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="flex items-center justify-center w-11 h-11 rounded-full border border-flamenco-ivory/30 text-flamenco-ivory/80 transition-all duration-300 hover:text-primary hover:border-primary hover:-translate-y-0.5"
            >
              <Icon size={20} strokeWidth={1.75} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary/60 to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
