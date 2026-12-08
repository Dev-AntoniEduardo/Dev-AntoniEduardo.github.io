export type Tone = 'ok' | 'wip' | 'muted'

const tones: Record<Tone, { dot: string; text: string }> = {
  ok: { dot: 'bg-ok', text: 'text-ok' },
  wip: { dot: 'bg-wip', text: 'text-wip' },
  muted: { dot: 'bg-muted', text: 'text-muted' },
}

/** Status semântico: ponto + texto (DESIGN.md → verde e âmbar só para status). */
export function StatusDot({ tone, label }: { tone: Tone; label: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-xs font-medium ${tones[tone].text}`}>
      <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${tones[tone].dot}`} />
      {label}
    </span>
  )
}
