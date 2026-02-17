import { create } from 'zustand';
import type { Poll, PollState } from '../types';

// Helper to generate IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

export const usePollStore = create<PollState>((set) => ({
  polls: [],

  addPoll: (question, options) => {
    const newPoll: Poll = {
      id: generateId(),
      question,
      options: options.map((text) => ({ id: generateId(), text, votes: 0 })),
      createdAt: Date.now(),
      totalVotes: 0,
    };
    set((state) => ({ polls: [newPoll, ...state.polls] }));
  },

  vote: (pollId, optionId) => {
    set((state) => ({
      polls: state.polls.map((poll) => {
        if (poll.id !== pollId) return poll;
        
        // Update specific option votes
        const updatedOptions = poll.options.map((opt) =>
          opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
        );

        return {
          ...poll,
          options: updatedOptions,
          totalVotes: poll.totalVotes + 1,
        };
      }),
    }));
  },

  deletePoll: (pollId) => {
    set((state) => ({
      polls: state.polls.filter((p) => p.id !== pollId),
    }));
  },
}));