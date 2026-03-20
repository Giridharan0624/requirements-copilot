import React from 'react';

export default function InputBox({ 
  value, 
  onChange, 
  onSubmit, 
  isLoading 
}: { 
  value: string; 
  onChange: (v: string) => void; 
  onSubmit: () => void; 
  isLoading: boolean;
}) {
  return (
    <div className="w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-2xl">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="bg-blue-500/20 text-blue-400 p-2 rounded-lg">📝</span>
        Product Requirements
      </h2>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type or paste your raw product requirements here... (e.g., 'Build a simple task tracker where users can sign up, create tasks, and mark them as done. Admin can see all tasks.')"
        className="w-full h-48 bg-black/20 border border-white/5 rounded-xl p-4 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none transition-all"
      />
      <div className="mt-4 flex justify-end">
        <button
          onClick={onSubmit}
          disabled={!value.trim() || isLoading}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold py-3 px-8 rounded-xl shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing Pipeline...
            </>
          ) : (
            'Generate Specs 🚀'
          )}
        </button>
      </div>
    </div>
  );
}
