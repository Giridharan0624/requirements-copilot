"use client";

import { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useHistory } from '@/hooks/useHistory';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function HistoryPage() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { history, isLoading: historyLoading, deleteHistory } = useHistory();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthenticated, authLoading, router]);

  if (authLoading || !isAuthenticated) return <div className="min-h-screen bg-gray-900" />;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navbar */}
      <nav className="bg-black/40 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <Link href="/dashboard" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
          Requirements Copilot
        </Link>
        <Link href="/dashboard" className="text-gray-300 hover:text-white transition-colors">Back to Dashboard</Link>
      </nav>

      <main className="max-w-4xl mx-auto p-6 mt-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="bg-purple-500/20 text-purple-400 p-2 rounded-xl">📚</span>
            Generation History
          </h2>
        </div>

        {historyLoading ? (
          <div className="flex justify-center p-12">
            <div className="w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
          </div>
        ) : history.length === 0 ? (
          <div className="text-center p-12 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-gray-400 text-lg">No past generations found.</p>
            <Link href="/dashboard" className="text-blue-400 hover:text-blue-300 mt-4 inline-block">Start generating now &rarr;</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <div key={item.id} className="bg-white/5 hover:bg-white/10 transition-colors border border-white/10 rounded-2xl p-6 group">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <p className="text-sm text-gray-400 mb-2">
                      {new Date(item.created_at).toLocaleString()}
                    </p>
                    <p className="text-gray-200 line-clamp-2">
                       {item.requirement}
                    </p>
                  </div>
                  <button 
                    onClick={() => deleteHistory(item.id)}
                    className="text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all p-2 bg-black/20 hover:bg-red-500/10 rounded-lg"
                    title="Delete record"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
