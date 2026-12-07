import type { AnchorHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

const styles: Record<Variant, string> = {
  primary:
    'bg-blue text-white shadow-[0_8px_30px_-8px] shadow-blue/60 hover:bg-blue-light hover:shadow-blue-light/60',
  secondary: 'glass text-fg hover:border-blue-light/50 hover:bg-card',
  ghost: 'text-muted hover:text-fg hover:bg-white/5',
}

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant
  icon?: ReactNode
  external?: boolean
}

/** Link com aparência de botão. */
export function ButtonLink({ variant = 'primary', icon, external, className = '', children, ...rest }: Props) {
  return (
    <a
      {...rest}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.97] ${styles[variant]} ${className}`}
    >
      {children}
      {icon}
    </a>
  )
}
