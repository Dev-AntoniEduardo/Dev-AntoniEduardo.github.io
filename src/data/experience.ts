import type { Localized } from '../config/site'

export type Experience = {
  company: string
  role: Localized
  /** Período (ex.: { pt: '2024 — atual', en: '2024 — present' }). null = não exibido. */
  period: Localized | null
  current: boolean
  activities: Localized[]
}

export const experiences: Experience[] = [
  {
    company: 'Integrar-RS',
    role: { pt: 'Analista de TI / Suporte N1/N2', en: 'IT Analyst / L1/L2 Support' },
    period: null, // Preencha quando quiser exibir as datas.
    current: true,
    activities: [
      { pt: 'Atendimento e resolução de incidentes de TI', en: 'Handling and resolving IT incidents' },
      { pt: 'Suporte a usuários e estações de trabalho', en: 'End-user and workstation support' },
      { pt: 'Administração de usuários e grupos no Active Directory', en: 'User and group administration in Active Directory' },
      { pt: 'Administração de contas e serviços de e-mail', en: 'Email account and service administration' },
      { pt: 'Gerenciamento e acompanhamento de chamados', en: 'Ticket management and follow-up' },
      { pt: 'Suporte à infraestrutura de TI', en: 'IT infrastructure support' },
      { pt: 'Monitoramento de ambientes', en: 'Environment monitoring' },
      { pt: 'Automação de rotinas e processos', en: 'Automation of routines and processes' },
      { pt: 'Diagnóstico de problemas de conectividade', en: 'Troubleshooting connectivity issues' },
    ],
  },
]
