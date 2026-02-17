import { usePollStore } from './store/usePollStore';
import { CreatePollForm } from './components/createPollForm'; 
import { PollCard } from './components/PollCard';
import { ClipboardList } from 'lucide-react';

function App() {
  const polls = usePollStore((state) => state.polls);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white flex items-center justify-center">
            <ClipboardList size={24} />
          </div>
          <h1 className="text-xl font-bold text-gray-900 text-center">PollMaster</h1>
        </div>
      </header>
      <main className="flex-1 flex items-start justify-center px-4 py-8">
        <div className="w-full max-w-3xl flex flex-col items-center">
          <div className="w-full flex justify-center">
            <CreatePollForm />
          </div>
          <div className="w-full space-y-6 flex flex-col items-center">
            {polls.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="text-lg">No active polls yet.</p>
                <p className="text-sm">Create one above to get started!</p>
              </div>
            ) : (
              polls.map((poll) => (
                <div key={poll.id} className="w-full flex justify-center">
                  <PollCard poll={poll} />
                </div>
              ))
            )}
          </div>
          
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-gray-400">
        <p>Built with React + TypeScript + Tailwind</p>
      </footer>
      
    </div>
  );
}

export default App;