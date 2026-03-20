import { Shield, Target, Eye } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-20 md:py-28 bg-card">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
            Sobre a <span className="text-gradient">QMF</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
            Na QMF Proteções para Máquinas, você encontra soluções completas e de confiança em proteções industriais, transportadores, caçambas e serviços de reforma. Trabalhamos com qualidade e eficiência para atender às suas necessidades com rapidez e segurança.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {[
            {
              icon: Target,
              title: "Missão",
              text: "Fornecer proteções industriais de alta qualidade que garantam segurança, durabilidade e eficiência para nossos clientes em todo o território nacional.",
            },
            {
              icon: Eye,
              title: "Visão",
              text: "Ser referência nacional em soluções de proteção para máquinas, reconhecidos pela excelência em nossos produtos e atendimento ao cliente.",
            },
            {
              icon: Shield,
              title: "Valores",
              text: "Qualidade, compromisso com o cliente, inovação, agilidade na entrega e responsabilidade em cada projeto que realizamos.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-background rounded-xl p-8 border border-border hover:border-primary/30 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground mb-3">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
