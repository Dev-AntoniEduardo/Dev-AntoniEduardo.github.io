# ANTONI.DEV

Portfólio profissional bilíngue (PT/EN) de **Antoni Cunha**: profissional de TI com experiência em suporte técnico e infraestrutura, com foco em redes, Linux, cloud e DevOps.

Estilo *premium dark tech*: terminal estilizado, glassmorphism moderado, animações suaves e layout responsivo.

## Tecnologias

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion](https://motion.dev) (Framer Motion) para as animações
- [Lucide React](https://lucide.dev) para os ícones
- Fonte [Inter](https://rsms.me/inter/) via Fontsource (sem requisição externa)

Não há biblioteca de i18n: a troca de idioma usa um Context simples (`src/context`).

## Instalação

Requer Node.js 20 ou mais recente.

```bash
npm install
```

## Execução local

```bash
npm run dev       # servidor de desenvolvimento em http://localhost:5173
npm run build     # checagem de tipos e build de produção em dist/
npm run preview   # serve o build de produção localmente
npm run lint      # análise estática (oxlint)
```

## Estrutura de pastas

```
public/
  favicon.svg
  og-image.png             # imagem de prévia (Open Graph) 1200x630
  projects/                # capas dos projetos
src/
  config/
    site.ts                # ← nome, e-mail, redes, currículo, disponibilidade
  data/
    translations.ts        # ← todos os textos da interface (PT e EN)
    projects.ts            # ← projetos
    skills.ts              # ← competências e níveis
    experience.ts          # ← experiência profissional
    education.ts           # ← formação e certificações
  context/                 # provedor de idioma
  hooks/
    useLanguage.ts         # idioma atual + traduções
    useActiveSection.ts    # seção ativa no menu
  components/
    Navbar.tsx  Hero.tsx  ProfileCard.tsx  About.tsx  Experience.tsx
    Skills.tsx  Projects.tsx  Education.tsx  Contact.tsx  Footer.tsx
    LanguageSwitcher.tsx
    ui/                    # Section, Reveal, Button, StatusDot, ícones de marca
  App.tsx
  main.tsx
  index.css                # tema (cores, fontes) e estilos globais
```

## Design

As regras visuais (cores, raios, espaçamento, tipografia, movimento e o que é proibido) estão em [DESIGN.md](DESIGN.md). Siga esse contrato ao criar seções novas: um só acento azul, raios 4/8, seções com `border-t` e o componente `Section`.

## Como alterar textos e dados

| O que mudar | Arquivo |
|---|---|
| Nome, e-mail, LinkedIn, GitHub, currículo, selo de disponibilidade | `src/config/site.ts` |
| Qualquer texto da interface (títulos, botões, "Sobre mim" etc.) | `src/data/translations.ts` — edite `pt` **e** `en` |
| Experiência (cargo, atividades, período) | `src/data/experience.ts` |
| Competências e nível de cada uma | `src/data/skills.ts` |
| Formação e certificações | `src/data/education.ts` |
| Cores e fontes | bloco `@theme` em `src/index.css` |

**Currículo:** coloque o PDF em `public/`, por exemplo `public/curriculo-antoni-cunha.pdf`. Depois, em `site.ts`, use `url: '/curriculo-antoni-cunha.pdf'` e `download: true`. O botão passa a se chamar "Baixar currículo".

**Níveis de competência:** `daily` (uso diário), `working` (aplico em projetos) ou `learning` (em aprendizado).

**Datas de experiência:** em `experience.ts`, preencha `period` com `{ pt: '2024 — atual', en: '2024 — present' }`. Enquanto for `null`, nenhuma data aparece.

**Nova certificação:** copie um item em `certifications` (`education.ts`). O status pode ser `completed`, `in-progress` ou `preparing`. Use `verifyUrl` para o link de verificação (Credly, Coursera etc.).

## Como adicionar projetos

1. Coloque uma capa em `public/projects/` (SVG, PNG ou WebP, de preferência 1200×675).
2. Em `src/data/projects.ts`, copie um objeto da lista e ajuste:

```ts
{
  id: 'meu-projeto',
  index: '04',
  title: 'Meu Projeto',
  description: { pt: 'Descrição em português.', en: 'Description in English.' },
  tech: ['Python', 'Docker'],
  status: 'in-progress',        // 'live' | 'in-progress' | 'planned'
  image: '/projects/meu-projeto.svg',
  repo: 'https://github.com/Dev-AntoniEduardo/meu-projeto', // ou null
  demo: null,                   // link opcional de demonstração
}
```

Com `repo: null`, o botão aparece desabilitado com o texto "Repositório em breve". Use isso para projetos privados ou ainda não autorizados para divulgação.

## Como publicar na Vercel

1. Envie o projeto para um repositório no GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório.
3. A Vercel detecta o Vite automaticamente. Confira as configurações:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy**.
5. Depois de publicar, atualize `url` em `src/config/site.ts` e, em `index.html`, troque `og:image` pela URL absoluta, por exemplo `https://SEU-DOMINIO/og-image.png`. Assim a prévia aparece corretamente no LinkedIn e no WhatsApp.

## Acessibilidade e desempenho

- HTML semântico, link "pular para o conteúdo", `aria-current` no menu e foco visível.
- Respeita `prefers-reduced-motion`.
- Imagens com `loading="lazy"` e dimensões definidas.
- Sem rolagem horizontal em telas pequenas.
- A ficha `antoni.yaml` do hero usa só dados reais de `site.ts` e `data/`.

## Informações a revisar

- Período (datas) na Integrar-RS: `experience.ts`.
- PDF do currículo: `site.ts`.
- Links de verificação das certificações: `education.ts`.
- Repositório do Network Checker, quando existir: `projects.ts`.
- Níveis de competência: revise e ajuste em `skills.ts`.
