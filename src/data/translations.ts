/**
 * Todos os textos da interface em PT e EN.
 * Para mudar um texto, edite as duas versões (pt e en).
 */
export type Language = 'pt' | 'en'

const pt = {
  meta: {
    title: 'Antoni Cunha — Redes, Infraestrutura e DevOps',
    description:
      'Portfólio de Antoni Cunha, profissional de TI com experiência em suporte técnico e infraestrutura, com foco em redes, Linux, cloud e DevOps.',
  },
  nav: {
    about: 'Sobre',
    experience: 'Experiência',
    skills: 'Competências',
    projects: 'Projetos',
    contact: 'Contato',
    resume: 'Currículo',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    skipToContent: 'Pular para o conteúdo',
    language: 'Idioma',
  },
  hero: {
    greeting: 'Olá, eu sou',
    title: 'Profissional de TI | Redes, Infraestrutura e DevOps',
    text: 'Atuo na área de Tecnologia da Informação, com experiência em suporte técnico e infraestrutura. Tenho interesse em redes, administração de sistemas, automação e cloud computing. Acredito em aprender na prática, resolver problemas e construir soluções que gerem resultados.',
    ctaProjects: 'Conheça meus projetos',
    ctaResume: 'Baixar currículo',
    ctaResumeView: 'Ver currículo',
  },
  terminal: {
    caption: 'Demonstração visual — dados ilustrativos',
    title: 'antoni@homelab: ~',
    lines: {
      whoami: 'Profissional de TI · Infra & Redes',
      focus: 'foco',
      focusValue: 'redes · linux · cloud · devops',
      services: 'serviços',
      healthy: 'saudável',
    },
  },
  about: {
    eyebrow: 'Sobre mim',
    title: 'Do suporte à infraestrutura, com o olhar na automação.',
    paragraphs: [
      'Sou profissional de Tecnologia da Informação e atuo com suporte técnico N1/N2 e infraestrutura. No dia a dia, cuido de usuários, estações de trabalho, contas, chamados e da saúde dos ambientes que mantêm a operação funcionando.',
      'Esse contato direto com problemas reais me levou à automação: transformar tarefas repetitivas em scripts e integrações confiáveis. Hoje direciono meus estudos para redes, Linux, cloud computing e DevOps.',
      'Sou estudante de Ciência da Computação e de Análise e Desenvolvimento de Sistemas (ADS), e aprendo construindo — em projetos pessoais, no meu homelab e em soluções que resolvem problemas do trabalho.',
    ],
    highlights: [
      { label: 'Suporte', value: 'N1 / N2' },
      { label: 'Foco atual', value: 'Redes & Cloud' },
      { label: 'Formação', value: 'Ciência da Computação · ADS' },
    ],
  },
  experience: {
    eyebrow: 'Experiência',
    title: 'Trajetória profissional',
    current: 'Atual',
    activities: 'Principais atividades',
  },
  skills: {
    eyebrow: 'Competências',
    title: 'Stack técnica',
    subtitle: 'Níveis honestos: o que uso todo dia, o que já aplico em projetos e o que estou aprendendo.',
    levels: { daily: 'Uso diário', working: 'Aplico em projetos', learning: 'Em aprendizado' },
  },
  projects: {
    eyebrow: 'Projetos',
    title: 'Projetos em destaque',
    subtitle: 'Soluções práticas e laboratórios de estudo em infraestrutura, redes e automação.',
    github: 'GitHub',
    demo: 'Demo',
    repoUnavailable: 'Repositório em breve',
    status: { live: 'Em produção', 'in-progress': 'Em desenvolvimento', planned: 'Planejado' },
  },
  education: {
    eyebrow: 'Formação',
    title: 'Formação e certificações',
    degree: 'Formação acadêmica',
    certs: 'Certificações',
    verify: 'Verificar',
    status: { completed: 'Concluído', 'in-progress': 'Em andamento', preparing: 'Em preparação' },
    upcoming: 'Próximas certificações serão adicionadas aqui.',
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Vamos conversar?',
    text: 'Estou aberto a oportunidades, trocas sobre infraestrutura e novos desafios. Me envie uma mensagem.',
    email: 'Enviar e-mail',
    copy: 'Copiar e-mail',
    copied: 'Copiado!',
  },
  footer: {
    tagline: 'Aprendendo, automatizando e evoluindo — um commit de cada vez.',
    rights: 'Todos os direitos reservados.',
    backToTop: 'Voltar ao topo',
  },
}

export type Translation = typeof pt

const en: Translation = {
  meta: {
    title: 'Antoni Cunha — Networking, Infrastructure & DevOps',
    description:
      'Portfolio of Antoni Cunha, an IT professional with experience in technical support and infrastructure, focused on networking, Linux, cloud and DevOps.',
  },
  nav: {
    about: 'About',
    experience: 'Experience',
    skills: 'Skills',
    projects: 'Projects',
    contact: 'Contact',
    resume: 'Resume',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
    language: 'Language',
  },
  hero: {
    greeting: "Hi, I'm",
    title: 'IT Professional | Networking, Infrastructure & DevOps',
    text: "I work in Information Technology, with hands-on experience in technical support and infrastructure. I'm interested in networking, systems administration, automation and cloud computing. I believe in learning by doing, solving problems and building solutions that deliver results.",
    ctaProjects: 'Explore my projects',
    ctaResume: 'Download resume',
    ctaResumeView: 'View resume',
  },
  terminal: {
    caption: 'Visual demo — illustrative data',
    title: 'antoni@homelab: ~',
    lines: {
      whoami: 'IT Professional · Infra & Networking',
      focus: 'focus',
      focusValue: 'networking · linux · cloud · devops',
      services: 'services',
      healthy: 'healthy',
    },
  },
  about: {
    eyebrow: 'About me',
    title: 'From support to infrastructure, with an eye on automation.',
    paragraphs: [
      'I am an Information Technology professional working in L1/L2 technical support and infrastructure. Day to day, I take care of users, workstations, accounts, tickets and the health of the environments that keep operations running.',
      'Working directly with real problems led me to automation: turning repetitive tasks into reliable scripts and integrations. Today my studies are focused on networking, Linux, cloud computing and DevOps.',
      'I am studying Computer Science and Systems Analysis and Development, and I learn by building — through personal projects, my homelab and solutions that solve real problems at work.',
    ],
    highlights: [
      { label: 'Support', value: 'L1 / L2' },
      { label: 'Current focus', value: 'Networking & Cloud' },
      { label: 'Education', value: 'Computer Science · Systems Dev.' },
    ],
  },
  experience: {
    eyebrow: 'Experience',
    title: 'Professional journey',
    current: 'Current',
    activities: 'Key responsibilities',
  },
  skills: {
    eyebrow: 'Skills',
    title: 'Technical stack',
    subtitle: 'Honest levels: what I use every day, what I apply in projects and what I am learning.',
    levels: { daily: 'Daily use', working: 'Applied in projects', learning: 'Learning' },
  },
  projects: {
    eyebrow: 'Projects',
    title: 'Featured projects',
    subtitle: 'Practical solutions and study labs in infrastructure, networking and automation.',
    github: 'GitHub',
    demo: 'Demo',
    repoUnavailable: 'Repository coming soon',
    status: { live: 'In production', 'in-progress': 'In development', planned: 'Planned' },
  },
  education: {
    eyebrow: 'Education',
    title: 'Education & certifications',
    degree: 'Academic background',
    certs: 'Certifications',
    verify: 'Verify',
    status: { completed: 'Completed', 'in-progress': 'In progress', preparing: 'Preparing' },
    upcoming: 'Upcoming certifications will be added here.',
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's talk?",
    text: "I'm open to opportunities, conversations about infrastructure and new challenges. Send me a message.",
    email: 'Send email',
    copy: 'Copy email',
    copied: 'Copied!',
  },
  footer: {
    tagline: 'Learning, automating and evolving — one commit at a time.',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}

export const translations: Record<Language, Translation> = { pt, en }
