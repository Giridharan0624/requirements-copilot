import React from 'react';

// Basic JSON viewer component for MVP
export default function OutputSection({ title, icon, data }: { title: string, icon: string, data: any }) {
  if (!data) return null;
  
  return (
    <div className="w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl mb-6">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="bg-white/10 p-2 rounded-lg">{icon}</span>
        {title}
      </h2>
      <div className="bg-black/30 rounded-xl p-4 overflow-x-auto">
        <pre className="text-sm text-gray-300 font-mono whitespace-pre-wrap">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </div>
  );
}
