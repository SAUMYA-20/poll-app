import React, { useState } from 'react';
import { usePollStore } from '../store/usePollStore';
import { Plus, Trash2 } from 'lucide-react';

export const CreatePollForm = () => {
  const addPoll = usePollStore((state) => state.addPoll);
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOptionField = () => setOptions([...options, '']);
  
  const removeOptionField = (index: number) => {
    if (options.length <= 2) return;
    setOptions(options.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || options.some((o) => !o.trim())) return;
    addPoll(question, options);
    setQuestion('');
    setOptions(['', '']);
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
      <h2 className="text-xl font-bold mb-6 text-gray-800 text-center">
        Create New Poll
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="flex justify-center">
          <input
            type="text"
            placeholder="What's your question?"
            className="w-full max-w-lg p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition text-gray-900 placeholder:text-gray-400"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
        </div>
        
        <div className="space-y-3 flex flex-col items-center">
          {options.map((opt, idx) => (
            <div key={idx} className="flex gap-2 w-full max-w-lg justify-center">
              <input
                type="text"
                placeholder={`Option ${idx + 1}`}
                className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-900 placeholder:text-gray-400"
                value={opt}
                onChange={(e) => handleOptionChange(idx, e.target.value)}
              />
              <button
                type="button"
                onClick={() => removeOptionField(idx)}
                className="p-3 text-red-500 hover:bg-red-50 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={options.length <= 2}
                aria-label="Remove option"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
          <button
            type="button"
            onClick={addOptionField}
            className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition"
          >
            <Plus size={16} /> Add Option
          </button>
          <button
            type="submit"
            className="bg-blue-600 text-white px-8 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition shadow-sm hover:shadow"
          >
            Create Poll
          </button>
        </div>
      </form>
    </div>
  );
};