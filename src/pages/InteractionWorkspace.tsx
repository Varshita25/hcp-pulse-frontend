import Header from '../components/Header/Header'
import InteractionForm from '../components/InteractionForm/InteractionForm'
import SignalsPanel from '../components/SignalsPanel/SignalsPanel'
import CopilotPanel from '../components/CopilotPanel/CopilotPanel'
import AgentActivity from '../components/AgentActivity/AgentActivity'
import NextBestAction from '../components/NextBestAction/NextBestAction'

function InteractionWorkspace() {
  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main className="mx-auto flex max-w-[1400px] flex-col gap-6 px-8 py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px]">
          <div className="flex flex-col gap-6">
            <InteractionForm />
            <SignalsPanel />
          </div>
          <div className="flex flex-col gap-6">
            <CopilotPanel />
            <AgentActivity />
          </div>
        </div>
        <NextBestAction />
      </main>
    </div>
  )
}

export default InteractionWorkspace
