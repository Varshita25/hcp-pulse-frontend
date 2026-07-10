import type { ReactNode } from 'react'

interface CardProps {
  title: string
  children: ReactNode
  className?: string
}

function Card({ title, children, className = '' }: CardProps) {
  return (
    <section
      className={`rounded-xl border border-navy-400/20 bg-white shadow-sm ${className}`}
    >
      <div className="border-b border-navy-400/15 px-6 py-4">
        <h2 className="text-base font-semibold text-navy-900">{title}</h2>
      </div>
      <div className="px-6 py-5">{children}</div>
    </section>
  )
}

export default Card
