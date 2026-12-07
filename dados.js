// ============================================================
//  EDITE AQUI — todo o conteúdo do portfólio vem deste arquivo.
//  Para adicionar um projeto novo, copie um bloco { ... } da lista
//  "projetos" e mude os campos. Nada mais precisa ser alterado.
// ============================================================

const PERFIL = {
  nome: "Antoni Cunha",
  titulo: "Infraestrutura de TI → DevOps",
  bio: "Trabalho com suporte N2 e infraestrutura em ambiente corporativo. Uso automação para tirar trabalho manual da TI, e estou levando isso para Cloud e DevOps.",
  sobre: [
    "Sou o Antoni Eduardo Borges da Cunha, de Viamão – RS. No dia a dia atuo com infraestrutura, redes, Active Directory, Zimbra e GLPI, resolvendo problemas reais de uma TI corporativa.",
    "Meu foco é transformar tarefas repetitivas em automação: scripts em PowerShell e Python, integrações entre sistemas e pipelines com GitHub Actions. Sou estudante de Análise e Desenvolvimento de Sistemas.",
    "Procuro vagas de DevOps Engineer Jr, Cloud Engineer Jr ou Infrastructure Engineer Jr."
  ],
  disponivel: "Aberto a vagas DevOps · Cloud · Infra Jr",
  curriculo: "https://github.com/Dev-AntoniEduardo/Curriculo",
  habilidades: ["Linux", "Windows Server", "Active Directory", "PowerShell", "Python", "Git", "GitHub Actions", "Zimbra", "GLPI", "Redes e troubleshooting"],
  estudando: ["AWS", "Docker", "Kubernetes", "Terraform", "Zabbix", "Grafana", "Go"],
  links: {
    github: "https://github.com/Dev-AntoniEduardo",
    linkedin: "https://www.linkedin.com/in/antoni-cunha",
    instagram: "https://instagram.com/Antoni_Cunha",
    email: "antonieduardo0010@gmail.com"
  }
};

// status: "concluido" | "andamento" | "futuro"
const projetos = [
  {
    titulo: "P.R.I.S.M.A.",
    subtitulo: "Plataforma de Registro, Integração e Segurança Multissistema de Acessos",
    descricao: "Gestores e RH pedem acessos por formulário, a TI aprova com um clique no Telegram e o sistema executa sozinho no Active Directory, no Zimbra e no GLPI. A TI deixa de digitar e passa a aprovar e auditar.",
    destaques: [
      "Cobre VPN/home office, admissão, desligamento e férias, incluindo desfazer as férias no retorno",
      "VPN liberada de manhã e removida à meia-noite automaticamente, com whitelist editável",
      "Abre um chamado no GLPI para cada pedido aprovado",
      "Tudo registrado para auditoria",
      "Testes automatizados e CI com GitHub Actions"
    ],
    tecnologias: ["Python", "Flask", "PowerShell", "Active Directory", "Supabase", "Telegram Bot", "GitHub Actions"],
    status: "concluido",
    ano: 2026,
    link: "",
    codigo: "https://github.com/Dev-AntoniEduardo/prisma-acessos",
    destaque: true
  },
  {
    titulo: "Produtividade Bot",
    descricao: "API de produtividade construída com FastAPI.",
    tecnologias: ["Python", "FastAPI"],
    status: "andamento",
    ano: 2026,
    link: "",
    codigo: "https://github.com/Dev-AntoniEduardo/produtividade-bot"
  },
  {
    titulo: "AWS + Terraform DevOps Lab",
    descricao: "Laboratório DevOps para provisionar infraestrutura na AWS com Terraform e automatizar deploys com GitHub Actions.",
    tecnologias: ["AWS", "Terraform", "Linux", "GitHub Actions"],
    status: "futuro",
    ano: 2027,
    link: "",
    codigo: ""
  },
  {
    titulo: "DevOps HomeLab",
    descricao: "Homelab para praticar DevOps: containers, proxy reverso, monitoramento e automação.",
    tecnologias: ["Linux", "Docker", "Nginx", "Grafana"],
    status: "futuro",
    ano: 2027,
    link: "",
    codigo: ""
  },
  {
    titulo: "Digital Trash Monitor",
    descricao: "Script PowerShell que limpa arquivos temporários do Windows automaticamente e gera logs, com configuração opcional de Prometheus e Grafana.",
    tecnologias: ["PowerShell", "Windows", "Prometheus", "Grafana"],
    status: "concluido",
    ano: 2025,
    link: "",
    codigo: "https://github.com/Dev-AntoniEduardo/digital-trash-monitor"
  },
  {
    titulo: "Primeiros passos em Go",
    descricao: "Estudos iniciais da linguagem Go.",
    tecnologias: ["Go"],
    status: "andamento",
    ano: 2025,
    link: "",
    codigo: "https://github.com/Dev-AntoniEduardo/Go"
  }
];
