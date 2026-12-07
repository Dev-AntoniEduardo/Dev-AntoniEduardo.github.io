import type { Localized } from '../config/site'

export type CredentialStatus = 'completed' | 'in-progress' | 'preparing'

export type Credential = {
  title: Localized
  /** Instituição/emissor. null = não exibido (não invente). */
  issuer: string | null
  status: CredentialStatus
  /** Link de verificação (Credly, Coursera etc.). null = sem botão. */
  verifyUrl: string | null
}

export const education: Credential[] = [
  {
    title: { pt: 'Ciência da Computação', en: 'Computer Science (Bachelor’s degree)' },
    issuer: null,
    status: 'in-progress',
    verifyUrl: null,
  },
  {
    title: { pt: 'Análise e Desenvolvimento de Sistemas (ADS)', en: 'Systems Analysis and Development (Associate degree)' },
    issuer: null,
    status: 'in-progress',
    verifyUrl: null,
  },
]

/** Para adicionar uma certificação nova, copie um item abaixo. */
export const certifications: Credential[] = [
  {
    title: { pt: 'Google IT Support', en: 'Google IT Support' },
    issuer: 'Google',
    status: 'completed',
    verifyUrl: null,
  },
  {
    title: { pt: 'AWS Certified Cloud Practitioner', en: 'AWS Certified Cloud Practitioner' },
    issuer: 'Amazon Web Services',
    status: 'preparing',
    verifyUrl: null,
  },
]
