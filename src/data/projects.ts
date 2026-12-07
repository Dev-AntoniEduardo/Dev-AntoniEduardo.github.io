import type { Localized } from '../config/site'

export type ProjectStatus = 'live' | 'in-progress' | 'planned'

export type Project = {
  id: string
  /** Número/ordem exibido no card (ex.: "01"). */
  index: string
  title: string
  subtitle?: Localized
  description: Localized
  tech: string[]
  status: ProjectStatus
  /** Imagem de capa em /public/projects. */
  image: string
  /**
   * Link do repositório. Use null quando ainda não existe ou não
   * está autorizado para divulgação pública — o botão aparece desabilitado.
   */
  repo: string | null
  /** Link de demonstração (opcional). */
  demo?: string | null
  /** Mostra uma observação abaixo dos botões. */
  note?: Localized
}

/**
 * Para adicionar um projeto: copie um objeto abaixo, mude os campos
 * e coloque uma imagem em public/projects/ (SVG, PNG ou WebP, ~1200x675).
 */
export const projects: Project[] = [
  {
    id: 'homelab',
    index: '01',
    title: 'DevOps HomeLab',
    description: {
      pt: 'Ambiente pessoal de laboratório para estudos de infraestrutura, Linux, Docker, containers, redes e monitoramento.',
      en: 'Personal lab environment for studying infrastructure, Linux, Docker, containers, networking and monitoring.',
    },
    tech: ['Ubuntu Server', 'Docker', 'Docker Compose', 'Linux', 'Networking'],
    status: 'in-progress',
    image: '/projects/homelab.svg',
    repo: 'https://github.com/Dev-AntoniEduardo/devops-homelab',
  },
  {
    id: 'prisma',
    index: '02',
    title: 'PRISMA',
    subtitle: {
      pt: 'Plataforma de Registro, Integração e Segurança Multissistema de Acessos',
      en: 'Multi-system Access Registration, Integration & Security Platform',
    },
    description: {
      pt: 'Plataforma de automação e integração de processos administrativos e de TI, com autenticação, controle de acesso, integrações e registro de atividades.',
      en: 'Automation and integration platform for administrative and IT processes, featuring authentication, access control, integrations and activity logging.',
    },
    tech: ['Python', 'Flask', 'Supabase', 'Active Directory', 'REST APIs'],
    status: 'live',
    image: '/projects/prisma.svg',
    // Desabilitado até autorização para divulgação pública.
    repo: null,
    note: {
      pt: 'Repositório privado — detalhes internos não são divulgados.',
      en: 'Private repository — internal details are not disclosed.',
    },
  },
  {
    id: 'network-checker',
    index: '03',
    title: 'Network Checker',
    description: {
      pt: 'Ferramenta desenvolvida em Go para verificar disponibilidade de servidores, testar portas e identificar problemas básicos de conectividade.',
      en: 'Go tool to check server availability, test ports and identify basic connectivity issues.',
    },
    tech: ['Go', 'TCP/IP', 'Networking'],
    status: 'in-progress',
    image: '/projects/network-checker.svg',
    repo: null,
  },
]
