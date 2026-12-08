# DESIGN.md — contrato visual do ANTONI.DEV

Regras fixas do site. Qualquer mudança visual deve respeitar este contrato, ou atualizá-lo de forma explícita.

## Público e tarefa

- **Público:** recrutadores e gestores técnicos (Brasil e exterior) contratando para Infra, Redes, Suporte e Cloud júnior.
- **Tarefa principal:** em menos de 10 segundos, entender quem é o Antoni, o que ele faz hoje, ver uma prova concreta (projetos) e chegar ao contato ou ao currículo.

## Direção

- **Padrão da categoria (evitar):** portfólio dev escuro com brilho azul no hero, nome em gradiente, cards de vidro, terminal com dados inventados.
- **Oposto previsível (evitar também):** currículo branco minimalista em uma coluna.
- **O que este site faz:** documento técnico organizado, como um runbook ou um README bem escrito. As seções são numeradas, com o título fixo à esquerda e o conteúdo à direita. Os dados aparecem em linhas e tabelas com linhas finas (hairlines). A ficha do hero (`antoni.yaml`) usa só dados reais.

## Tokens

| Papel | Valor |
|---|---|
| Fundo | `--color-bg` #080B12 |
| Superfície | `--color-bg-2` #0D1320 |
| Linha (hairline) | `--color-line` #1E293B |
| Texto | `--color-fg` #F8FAFC |
| Texto secundário | `--color-muted` #94A3B8 |
| **Acento (único)** | azul: `--color-blue` #3B82F6 (preenchimento) e `--color-blue-light` #60A5FA (texto/link) |
| Status: concluído/ativo | `--color-ok` #22C55E |
| Status: em andamento | `--color-wip` #F59E0B |

- **Uma família de cinza:** slate (fria).
- **O acento azul é usado só em:** ação principal, link, item ativo do menu e foco.
- **Verde e âmbar são só semânticos:** status de projeto, experiência e certificação.

## Forma

Escala de raio: **4 / 8 / pílula**.

- 4px (`rounded`): tags e segmentos do seletor de idioma.
- 8px (`rounded-lg`): botões, painéis e imagens.
- Pílula (`rounded-full`): somente o ponto de status.

## Tipografia

- Inter (texto) e monoespaçada do sistema (metadados, números de seção, `antoni.yaml`).
- Ênfase apenas por peso. Nada de troca de família tipográfica no meio de um título.

## Espaçamento

- Container: `max-w-6xl`, `px-6` (`sm:px-8`).
- Seções: `py-20 sm:py-24`, separadas por hairline (`border-t border-line`).
- Grade das seções: `lg:grid-cols-[12rem_1fr]` com `gap-10 lg:gap-16`.
- Ritmo interno: 4, 8, 12, 16, 24, 32 e 48 px (escala do Tailwind).

## Proibido

Glassmorphism, blur decorativo, brilho/glow, texto em gradiente, fundo de grade, emoji na interface, bolinhas de janela de terminal, dados ou métricas inventados, animação de "ping".

## Movimento

- Entrada das seções: opacidade com 12px de deslocamento, 400ms, ease-out forte.
- Clique em botão: escala 0,97.
- Com `prefers-reduced-motion`, tudo vira corte seco.

## Rótulos (um por intenção)

- Currículo: "Ver currículo" / "View resume". Se houver PDF: "Baixar currículo" / "Download resume".
- Projetos: "Conheça meus projetos" (hero).
- Código: "Código" / "Code".
