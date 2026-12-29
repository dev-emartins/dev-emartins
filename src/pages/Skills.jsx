
import { ButtonLink, Card, GraphicCard } from "@/components/ui";
import {
  Computer,
  Server,
  Cloud,
  ChartBarDecreasing,
  Globe,
  Smartphone,
  ArrowUpRight,
  Code2,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Computer,
    items: [
      { name: "React (Vite)", level: 90 },
      { name: "HTML", level: 95 },
      { name: "CSS", level: 88 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    items: [
      { name: "Java", level: 85 },
      { name: "Spring Boot", level: 82 },
      { name: "Node.js", level: 78 },
      { name: "PostgreSQL", level: 80 },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    items: [
      { name: "AWS", level: 75 },
      { name: "Docker", level: 82 },
      { name: "Kubernetes", level: 68 },
      { name: "CI/CD", level: 80 },
    ],
  },
  {
    title: "Monitoramento",
    icon: ChartBarDecreasing,
    items: [
      { name: "Prometheus", level: 75 },
      { name: "Grafana", level: 82 },
      { name: "Splunk", level: 70 },
      { name: "Logstash", level: 72 },
    ],
  },
];

const tools = [
  "VS Code",
  "IntelliJ IDEA",
  "Git",
  "GitHub",
  "GitFlow",
  "Docker Compose",
  "Vercel",
  "Maven",
  "Gradle",
  "Swagger UI",
  "Jenkins",
  "JUnit 5",
  "Mockito",
  "JaCoCo",
  "SonarQube",
  "Jira",
  "MongoDB",
  "MySQL",
  "OracleDB",
  "Confluence",
  "Linux",
];

const highlights = [
  {
    icon: Globe,
    title: "Desenvolvimento Web",
    description:
      "Desenvolvimento de aplicações web modernas, funcionais e com foco na experiência do usuário.",
  },
  {
    icon: Smartphone,
    title: "Design Responsivo",
    description:
      "Interfaces adaptáveis, intuitivas e otimizadas para diferentes dispositivos e resoluções.",
  },
  {
    icon: Cloud,
    title: "Cloud & Escalabilidade",
    description:
      "Conhecimentos em infraestrutura, conteinerização e arquiteturas preparadas para evoluir.",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="w-full max-w-7xl px-5 sm:px-8 py-8 md:py-16"
    >
      {/* Cabeçalho */}
      <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
        <h2
          id="skills-title"
          className="text-xl md:text-2xl uppercase font-bold tracking-tight"
        >
          Minhas Habilidades
        </h2>

        <p className="mt-5 text-base sm:text-lg leading-relaxed">
          Tecnologias e ferramentas que utilizo para desenvolver
          soluções eficientes, escaláveis e alinhadas às necessidades
          de cada projeto.
        </p>
      </div>

      {/* Categorias de habilidades */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
        {skillCategories.map((category) => (
          <GraphicCard
            key={category.title}
            icon={category.icon}
            title={category.title}
            items={category.items}
          />
        ))}
      </div>

      {/* Ferramentas */}
      <section className="mt-20 md:mt-24">
        <div className="flex flex-col items-center text-center mb-9"> 
          <h2
            id="skills-title"
            className="text-xl md:text-2xl uppercase font-bold tracking-tight"
          >
            Ferramentas & Tecnologias
          </h2>

          <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed">
            Ferramentas que complementam meu fluxo de trabalho,
            produtividade e qualidade de desenvolvimento.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          {tools.map((tool) => (
            <ButtonLink
              key={tool}
              text={tool}
              className="w-fit"
              variant="outline"
            />
          ))}
        </div>
      </section>

      {/* Áreas de atuação */}
      <section className="mt-20 md:mt-24">
        <div className="flex flex-col items-center text-center mb-10">
          <h2
            id="skills-title"
            className="text-xl md:text-2xl uppercase font-bold tracking-tight"
          >
            Áreas de Atuação
          </h2>

          <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed">
            Aplicação dos conhecimentos técnicos na construção de
            produtos digitais e soluções de software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {highlights.map((item) => (
            <Card
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </section>
    </section>
  );
}

export default Skills;