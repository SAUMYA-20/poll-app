import React from 'react';
import type { Poll } from '../types';
import { usePollStore } from '../store/usePollStore';
import { BarChart2, Trash2 } from 'lucide-react';
// import { cn } from '../lib/utils';

interface PollCardProps {
  poll: Poll;
}

export const PollCard = ({ poll }: PollCardProps) => {
  const vote = usePollStore((state) => state.vote);
  const deletePoll = usePollStore((state) => state.deletePoll);

  const getPercentage = (votes: number) => {
    if (poll.totalVotes === 0) return 0;
    return Math.round((votes / poll.totalVotes) * 100);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-bold text-gray-800">{poll.question}</h3>
        <button
          onClick={() => deletePoll(poll.id)}
          className="text-gray-400 hover:text-red-500 transition"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="space-y-3">
        {poll.options.map((option) => {
          const percentage = getPercentage(option.votes);
          return (
            <button
              key={option.id}
              onClick={() => vote(poll.id, option.id)}
              className="w-full relative group text-left"
            >
              <div className="absolute inset-0 bg-gray-50 rounded-lg overflow-hidden">
                <div
                  className="h-full bg-blue-100 group-hover:bg-blue-200 transition-all duration-500 ease-out"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              
              <div className="relative flex justify-between items-center p-3">
                <span className="font-medium text-gray-700 group-hover:text-blue-700">
                  {option.text}
                </span>
                <span className="text-sm font-bold text-gray-500 group-hover:text-blue-600">
                  {percentage}% ({option.votes})
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2 text-xs text-gray-400">
        <BarChart2 size={14} />
        <span>{poll.totalVotes} total votes</span>
      </div>
    </div>
  );
};