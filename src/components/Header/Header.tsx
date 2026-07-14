import { Brain, Sparkles } from 'lucide-react'

function Header() {
  return (
    <header
      className="sticky top-0 z-10 flex items-center justify-between px-8 py-4 shadow-sm"
      style={{ backgroundImage: 'linear-gradient(90deg, #2563EB, #4F46E5)' }}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25">
          <Brain className="h-5 w-5" strokeWidth={2} />
        </div>
        <div>
          <h1 className="flex items-center gap-1.5 text-base font-semibold tracking-tight text-white">
            HCP Pulse AI
            <Sparkles className="h-3.5 w-3.5 text-white/80" strokeWidth={2} />
          </h1>
          <p className="text-xs text-white/75">AI-powered HCP Interaction Intelligence</p>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span className="text-xs font-medium text-white">Agent Ready</span>
      </div>
    </header>
  )
}

export default Header
