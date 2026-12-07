import { motion, useReducedMotion } from 'motion/react'
import { useLanguage } from '../hooks/useLanguage'

/** Terminal decorativo do hero. Os dados são ilustrativos (indicado na legenda). */
export function TerminalCard() {
  const { t } = useLanguage()
  const reduce = useReducedMotion()
  const L = t.terminal.lines

  const lines: { cmd?: string; out?: React.ReactNode }[] = [
    { cmd: 'whoami', out: <span className="text-fg">{L.whoami}</span> },
    {
      cmd: 'cat focus.txt',
      out: (
        <>
          <span className="text-muted">{L.focus}:</span> <span className="text-blue-light">{L.focusValue}</span>
        </>
      ),
    },
    {
      cmd: 'docker compose ps --format "{{.Name}}\\t{{.Status}}"',
      out: (
        <div className="grid grid-cols-[auto_1fr] gap-x-4">
          {['nginx', 'grafana', 'zabbix-server'].map((s) => (
            <div key={s} className="contents">
              <span className="text-fg">{s}</span>
              <span className="text-terminal">● {L.healthy}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      cmd: 'ping -c 3 1.1.1.1 | tail -1',
      out: <span className="text-muted">rtt min/avg/max = 11.8/12.4/13.1 ms</span>,
    },
  ]

  return (
    <figure className="relative w-full">
      {/* brilho */}
      <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[2rem] bg-blue/15 blur-3xl" />

      <div className="glass overflow-hidden rounded-2xl shadow-2xl shadow-black/50">
        <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]/80" />
          <span className="size-3 rounded-full bg-[#febc2e]/80" />
          <span className="size-3 rounded-full bg-[#28c840]/80" />
          <span className="ml-3 truncate font-mono text-xs text-muted">{t.terminal.title}</span>
        </div>

        <div className="space-y-3 p-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]" aria-hidden="true">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.45, duration: 0.4 }}
            >
              <div className="break-all">
                <span className="text-terminal">➜</span> <span className="text-blue-light">~</span>{' '}
                <span className="text-fg">{line.cmd}</span>
              </div>
              <div className="mt-1 pl-4">{line.out}</div>
            </motion.div>
          ))}
          <div>
            <span className="text-terminal">➜</span> <span className="text-blue-light">~</span>{' '}
            <span className="cursor-blink inline-block h-4 w-2 translate-y-0.5 bg-fg/80" />
          </div>
        </div>
      </div>

      <figcaption className="mt-3 text-center font-mono text-[11px] text-muted/80">{t.terminal.caption}</figcaption>
    </figure>
  )
}
