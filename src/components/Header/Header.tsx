function Header() {
  return (
    <header className="flex items-center justify-between border-b border-navy-400/20 bg-white px-8 py-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-navy-900">
          HCP Pulse AI
        </h1>
        <p className="text-sm text-navy-600">Interaction Intelligence Workspace</p>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-navy-400/20 bg-accent-soft px-3 py-1.5">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span className="text-xs font-medium text-navy-800">Agent Ready</span>
      </div>
    </header>
  )
}

export default Header
