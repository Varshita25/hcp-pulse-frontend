import type { ReactNode } from 'react'

interface CardProps {
  title: ReactNode
  children: ReactNode
  className?: string
  actions?: ReactNode
}

function Card({ title, children, className = '', actions }: CardProps) {
  return (
    <section
      className={`rounded-2xl border border-navy-400 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-16px_rgba(15,23,42,0.16)] ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-navy-400 px-7 py-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold tracking-tight text-navy-800">
          {title}
        </h2>
        {actions}
      </div>
      <div className="px-7 py-6">{children}</div>
    </section>
  )
}

export default Card
