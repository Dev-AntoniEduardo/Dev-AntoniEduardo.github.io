/**
 * ============================================================
 *  CONFIGURAÇÃO CENTRAL — edite aqui seus dados pessoais.
 *  Textos da interface: src/data/translations.ts
 *  Projetos:            src/data/projects.ts
 *  Competências:        src/data/skills.ts
 *  Experiência:         src/data/experience.ts
 *  Formação/certific.:  src/data/education.ts
 * ============================================================
 */

export type Localized = { pt: string; en: string }

export const site = {
  brand: 'ANTONI.DEV',
  name: 'Antoni Cunha',
  /** URL pública final do site (usada em SEO/Open Graph). Ajuste após publicar na Vercel. */
  url: 'https://dev-antonieduardo.github.io',

  /** E-mail de contato. Deixe '' para esconder o botão de e-mail. */
  email: 'antonieduardo0010@gmail.com',

  socials: {
    linkedin: 'https://linkedin.com/in/antoni-cunha',
    github: 'https://github.com/Dev-AntoniEduardo',
  },

  /**
   * Currículo. Para "Baixar currículo" funcionar como download,
   * coloque o PDF em /public (ex.: public/curriculo-antoni-cunha.pdf)
   * e troque `url` por '/curriculo-antoni-cunha.pdf' e `download` por true.
   * Deixe `url: ''` para esconder os botões de currículo.
   */
  resume: {
    url: 'https://github.com/Dev-AntoniEduardo/Curriculo',
    download: false,
  },

  /** Selo "disponível para oportunidades" no topo. */
  availability: {
    enabled: true,
    label: {
      pt: 'Aberto a oportunidades em Infra, Redes e Cloud',
      en: 'Open to Infrastructure, Networking & Cloud roles',
    } satisfies Localized,
  },

  location: { pt: 'Rio Grande do Sul, Brasil', en: 'Rio Grande do Sul, Brazil' } satisfies Localized,
} as const
