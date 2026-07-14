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
      <main className="mx-auto flex max-w-[1440px] flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[320px_1fr] lg:grid-cols-[380px_1fr]">
          <div className="flex flex-col gap-6">
            <CopilotPanel />
            <AgentActivity />
          </div>
          <div className="flex flex-col gap-6">
            <InteractionForm />
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <SignalsPanel />
              <NextBestAction />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default InteractionWorkspace
