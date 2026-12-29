
import { FileDown, Code2, BriefcaseBusiness, IdCard } from "lucide-react";
import { Download, Image, ButtonLink } from "@components/ui";
import about_user from "@assets/about_user.webp";

const technologies = [
  "Java",
  "Spring Boot",
  "React",
  "PostgreSQL",
  "Docker",
  "Git",
];

function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="w-full max-w-7xl mx-auto px-5 py-8 sm:px-8 md:py-16"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-center">

        {/* Imagem e identificação */}
        <div className="relative w-full max-w-md mx-auto lg:max-w-none">            
          
          <div className="relative z-10 p-3 rounded-3xl bg-button/10 border border-button/30">
            <div className="absolute -top-4 -left-4 z-20 p-3 rounded-xl bg-background/80 backdrop-blur-xl border-2 border-button/30">
                <Code2 size={24} />
            </div>
            <Image
              className="rounded-2xl"
              classNameFigure="w-full overflow-hidden rounded-2xl"
              src={about_user}
              alt="Fotografia de Everaldo Martins"
            />
          </div>

          {/* Identificação */}
          <div className="relative sm:absolute sm:-bottom-7 sm:-right-5 z-20 mt-4 sm:mt-0 mx-3 sm:mx-0 p-4 sm:p-5 bg-background/40 backdrop-blur-xl rounded-2xl border border-button/30 bg-primary shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-accent/15 text-accent">
                <IdCard size={24} />
              </div>

              <div>
                <h3 className="font-bold text-base">
                  Everaldo Martins
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Desenvolvedor Full Stack
                </p>
              </div>
            </div>
          </div>

          {/* Decoração inferior */}
          <div className="absolute -bottom-5 -left-5 w-20 h-20 bg-accent/10 rounded-full blur-2xl" />
        </div>

        {/* Conteúdo */}
        <div className="w-full flex flex-col items-start">
          <h2
            id="skills-title"
            className="text-xl md:text-2xl uppercase font-bold tracking-tight"
          >
            Conheça um pouco sobre mim
          </h2>      

          <h3 className="mt-5 text-xl sm:text-xl font-bold">
            Olá! Sou Everaldo Martins.
          </h3>

          <p className="mt-5 text-base text-justify leading-relaxed text-foreground">
            Minha paixão pela programação nasceu do desejo de
            compreender o funcionamento interno dos sistemas.
            Desde então, tenho investido no meu crescimento técnico,
            desenvolvendo projetos e explorando tecnologias para
            construir aplicações sólidas, organizadas e fáceis de manter.
          </p>

          <p className="mt-4 text-base text-justify leading-relaxed text-foreground">
            Tenho me dedicado ao desenvolvimento de APIs REST,
            arquitetura de software, organização de dados e testes
            automatizados. Também exploro bancos de dados relacionais
            e não relacionais, conteinerização e tecnologias de nuvem.
          </p>

          <p className="mt-4 text-base text-justify leading-relaxed text-foreground">
            Atuo no desenvolvimento web, trabalhando tanto no backend
            quanto no frontend, com tecnologias como Java, Spring Boot,
            Node.js, React e Next.js.
          </p>

          <p className="mt-4 text-base text-justify leading-relaxed text-foreground">
            Acredito que boas soluções tecnológicas combinam código
            de qualidade, desempenho e usabilidade. Meu objetivo é
            desenvolver aplicações com interfaces intuitivas,
            estruturas bem definidas e boas práticas de engenharia
            de software.
          </p>

          {/* Tecnologias */}
          <div className="w-full mt-7">
            <h2
              id="tecnologias-title"
              className="text-xl md:text-2xl font-bold uppercase tracking-tight mb-4"
            >
              Principais Tecnologias
            </h2>
            <div className="flex flex-wrap gap-2 mt-3">
              {technologies.map((technology) => (
                <ButtonLink
                    key={technology}
                    text={technology}
                    className="w-fit"
                    variant="secondary"
                />                
              ))}
            </div>
          </div>

          {/* Informações e ação */}
          <div className="w-full mt-8 pt-6 border-t border-button/20 flex flex-col md:justify-between sm:flex-row items-center gap-2">

            <Download
              icon={FileDown}
              to="/files/curriculo.pdf"
              label="Download CV"
            />

            <ButtonLink
                icon={BriefcaseBusiness}
                text="Aberto a oportunidades"
                link="/contact"
                variant="ghost"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;