import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-[background-color,border-color,transform] duration-150 ease-out active:scale-[0.97]'

const styles: Record<Variant, string> = {
  primary: 'bg-blue text-fg hover:bg-blue/85',
  secondary: 'border border-line text-fg hover:border-muted/60 hover:bg-bg-2',
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant
  icon?: ReactNode
  external?: boolean
}

/** Link com aparência de botão. Raio 8px (DESIGN.md → Forma). */
export function ButtonLink({ variant = 'primary', icon, external, className = '', children, ...rest }: Props) {
  return (
    <a
      {...rest}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`${base} ${styles[variant]} ${className}`}
    >
      {children}
      {icon}
    </a>
  )
}

/** Mesmo visual, para ações sem navegação (ex.: <button>). */
export function buttonClass(variant: Variant = 'secondary') {
  return `${base} ${styles[variant]}`
}
