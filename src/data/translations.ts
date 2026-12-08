/**
 * Todos os textos da interface em PT e EN.
 * Para mudar um texto, edite as duas versões (pt e en).
 * Rótulos seguem DESIGN.md: um rótulo por intenção.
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
    education: 'Formação',
    contact: 'Contato',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    skipToContent: 'Pular para o conteúdo',
    language: 'Idioma',
    main: 'Navegação principal',
  },
  resume: { view: 'Ver currículo', download: 'Baixar currículo' },
  hero: {
    title: 'Profissional de TI | Redes, Infraestrutura e DevOps',
    text: 'Atuo na área de Tecnologia da Informação, com experiência em suporte técnico e infraestrutura. Tenho interesse em redes, administração de sistemas, automação e cloud computing. Acredito em aprender na prática, resolver problemas e construir soluções que gerem resultados.',
    ctaProjects: 'Conheça meus projetos',
  },
  profile: {
    file: 'antoni.yaml',
    caption: 'Resumo do perfil',
    keys: {
      role: 'cargo',
      company: 'empresa',
      focus: 'foco',
      education: 'formação',
      certs: 'certificações',
      location: 'local',
      status: 'status',
    },
    focus: ['redes', 'linux', 'cloud', 'devops'],
    open: 'aberto a oportunidades',
  },
  about: {
    label: 'Sobre',
    lead: 'Do suporte à infraestrutura, com o olhar na automação.',
    paragraphs: [
      'Sou profissional de Tecnologia da Informação e atuo com suporte técnico N1/N2 e infraestrutura. No dia a dia, cuido de usuários, estações de trabalho, contas, chamados e da saúde dos ambientes que mantêm a operação funcionando.',
      'Esse contato direto com problemas reais me levou à automação: transformar tarefas repetitivas em scripts e integrações confiáveis. Hoje direciono meus estudos para redes, Linux, cloud computing e DevOps.',
      'Sou estudante de Ciência da Computação e de Análise e Desenvolvimento de Sistemas (ADS), e aprendo construindo: em projetos pessoais, no meu homelab e em soluções que resolvem problemas do trabalho.',
    ],
  },
  experience: {
    label: 'Experiência',
    current: 'Atual',
    activities: 'Atividades',
  },
  skills: {
    label: 'Competências',
    lead: 'Como uso cada tecnologia hoje: no dia a dia, em projetos ou em estudo.',
    levels: { daily: 'Uso diário', working: 'Em projetos', learning: 'Estudando' },
  },
  projects: {
    label: 'Projetos',
    lead: 'Soluções práticas e laboratórios de estudo em infraestrutura, redes e automação.',
    stack: 'Stack',
    status: 'Status',
    code: 'Código',
    demo: 'Demo',
    repoUnavailable: 'Repositório em breve',
    statuses: { live: 'Em produção', 'in-progress': 'Em desenvolvimento', planned: 'Planejado' },
  },
  education: {
    label: 'Formação',
    degree: 'Formação acadêmica',
    certs: 'Certificações',
    verify: 'Verificar',
    statuses: { completed: 'Concluído', 'in-progress': 'Em andamento', preparing: 'Em preparação' },
    upcoming: 'Novas certificações entram aqui.',
  },
  contact: {
    label: 'Contato',
    lead: 'Vamos conversar?',
    text: 'Estou aberto a oportunidades em infraestrutura, redes e cloud. O jeito mais rápido de falar comigo é por e-mail.',
    copy: 'Copiar e-mail',
    copied: 'E-mail copiado',
    copyFailed: 'Não foi possível copiar. Selecione o endereço acima.',
  },
  footer: {
    tagline: 'Em evolução contínua: redes, Linux, cloud e automação.',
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
    education: 'Education',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skipToContent: 'Skip to content',
    language: 'Language',
    main: 'Main navigation',
  },
  resume: { view: 'View resume', download: 'Download resume' },
  hero: {
    title: 'IT Professional | Networking, Infrastructure & DevOps',
    text: "I work in Information Technology, with hands-on experience in technical support and infrastructure. I'm interested in networking, systems administration, automation and cloud computing. I believe in learning by doing, solving problems and building solutions that deliver results.",
    ctaProjects: 'Explore my projects',
  },
  profile: {
    file: 'antoni.yaml',
    caption: 'Profile summary',
    keys: {
      role: 'role',
      company: 'company',
      focus: 'focus',
      education: 'education',
      certs: 'certifications',
      location: 'location',
      status: 'status',
    },
    focus: ['networking', 'linux', 'cloud', 'devops'],
    open: 'open to opportunities',
  },
  about: {
    label: 'About',
    lead: 'From support to infrastructure, with an eye on automation.',
    paragraphs: [
      'I am an Information Technology professional working in L1/L2 technical support and infrastructure. Day to day, I take care of users, workstations, accounts, tickets and the health of the environments that keep operations running.',
      'Working directly with real problems led me to automation: turning repetitive tasks into reliable scripts and integrations. Today my studies are focused on networking, Linux, cloud computing and DevOps.',
      'I am studying Computer Science and Systems Analysis and Development, and I learn by building: through personal projects, my homelab and solutions that solve real problems at work.',
    ],
  },
  experience: {
    label: 'Experience',
    current: 'Current',
    activities: 'Responsibilities',
  },
  skills: {
    label: 'Skills',
    lead: 'How I use each technology today: daily, in projects, or while studying.',
    levels: { daily: 'Daily use', working: 'In projects', learning: 'Studying' },
  },
  projects: {
    label: 'Projects',
    lead: 'Practical solutions and study labs in infrastructure, networking and automation.',
    stack: 'Stack',
    status: 'Status',
    code: 'Code',
    demo: 'Demo',
    repoUnavailable: 'Repository coming soon',
    statuses: { live: 'In production', 'in-progress': 'In development', planned: 'Planned' },
  },
  education: {
    label: 'Education',
    degree: 'Academic background',
    certs: 'Certifications',
    verify: 'Verify',
    statuses: { completed: 'Completed', 'in-progress': 'In progress', preparing: 'Preparing' },
    upcoming: 'New certifications will be listed here.',
  },
  contact: {
    label: 'Contact',
    lead: "Let's talk?",
    text: "I'm open to infrastructure, networking and cloud roles. Email is the fastest way to reach me.",
    copy: 'Copy email',
    copied: 'Email copied',
    copyFailed: "Couldn't copy. Select the address above.",
  },
  footer: {
    tagline: 'Always evolving: networking, Linux, cloud and automation.',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}

export const translations: Record<Language, Translation> = { pt, en }
