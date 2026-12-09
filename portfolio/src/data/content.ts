export const WHATSAPP_URL =
    "https://wa.me/5514998971786?text=Ol%C3%A1%20Jo%C3%A3o%20Paulo%2C%20vim%20pelo%20seu%20portf%C3%B3lio!";
export const LINKEDIN_URL = 
    "https://www.linkedin.com/in/jo%C3%A3o-paulo-ladeira-425814248/";

export const skills = [
    "React", "TypeScript", "C#", ".NET", "JavaScript", 
    "SQL Server", "Unity", "REST APIs", 
    "Git", "Docker", "Python", "HTML / CSS", 
    "Análise de Dados", "Inteligência Artificial",
]

export interface Experience{
    company: string;
    role: string;
    desc: string;
}

export const experiences: Experience[] = [
    {
        company: "Beatrice Peanuts",
        role: "Assistente de Estoque",
        desc: "Gestão e controle de matéria-prima, inventário e formação de lotes de exportação para otimizar o fluxo de produção.",
    },
    {
        company: "Beatrice Peanuts",
        role: "Auxiliar de PCP",
        desc: "Abertura e acompanhamento de lotes e ordens de produção, garantindo o controle operacional da fábrica.",
    },
    {
        company: "Agromérica Agrometalurgica LTDA",
        role: "Auxiliar de PCP",
        desc: "Planejamento da produção e requisição de matéria-prima com foco em automação de processos e confecção de planilhas.",
    },
];

export interface EducationItem {
  institution: string;
  course: string;
  desc: string;
}

export const education: EducationItem[] = [
  {
    institution: "UNIMAR",
    course: "Tecnólogo em Inteligência Artificial",
    desc: "Aprendizado de máquina, algoritmos avançados e aplicações inteligentes de dados.",
  },
  {
    institution: "UNIMAR",
    course: "Tecnólogo em Jogos Digitais",
    desc: "Mecânicas de jogos, lógica de programação e arquitetura de sistemas interativos.",
  },
  {
    institution: "Instituto Libano",
    course: "Pós-Graduação em Desenvolvimento Java com PHP",
    desc: "Linguagens backend robustas, arquitetura de software e desenvolvimento web.",
  },
  {
    institution: "UNIMAR",
    course: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    desc: "Engenharia de software, modelagem de bancos de dados e desenvolvimento de aplicações web.",
  },
  {
    institution: "ETEC",
    course: "Técnico em Análise e Desenvolvimento de Sistemas",
    desc: "Lógica de programação, estrutura de dados e fundamentos de desenvolvimento.",
  },
  {
    institution: "ETEC",
    course: "Técnico em Redes de Computadores",
    desc: "Infraestrutura de TI, protocolos de comunicação e configuração de redes.",
  },
];