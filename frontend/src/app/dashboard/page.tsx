"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { generationService } from '@/services/generation';
import InputBox from '@/components/InputBox';
import OutputSection from '@/components/OutputSection';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const Skeleton = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-8 bg-white/10 rounded-xl w-1/3 mb-4"></div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="bg-white/5 border border-white/5 rounded-xl p-5 h-32">
          <div className="h-4 bg-white/10 rounded w-1/2 mb-2"></div>
          <div className="h-3 bg-white/5 rounded w-3/4 mb-1"></div>
          <div className="h-3 bg-white/5 rounded w-2/3"></div>
        </div>
      ))}
    </div>
  </div>
);

export default function DashboardPage() {
  const { isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const [requirement, setRequirement] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('features');
  const [history, setHistory] = useState<any[]>([]);
  const [userName, setUserName] = useState('');
  const [isDownloadingZip, setIsDownloadingZip] = useState(false);
  const [currentHistoryId, setCurrentHistoryId] = useState<number | null>(null);
  const router = useRouter();

  const decodeToken = (token: string) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      return JSON.parse(jsonPayload);
    } catch (e) {
      return {};
    }
  };

  const fetchHistory = async () => {
    try {
      const data = await generationService.getHistory();
      setHistory(data);
    } catch (err) {
      console.error('Failed to fetch history', err);
    }
  };

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace('/login');
    } else if (isAuthenticated) {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        if (token) {
          const payload = decodeToken(token);
          if (payload.name) setUserName(payload.name);
        }
      }
      fetchHistory();
    }
  }, [isAuthenticated, authLoading, router]);

  const handleGenerate = async () => {
    if (!requirement.trim()) return;
    setIsLoading(true);
    setError('');
    // Notice: not putting result=null here so previous stays visible during generate switch
    try {
      const data = await generationService.generateSpecs(requirement);
      setResult(data);
      const updatedHistory = await generationService.getHistory();
      setHistory(updatedHistory); // refresh list
      if (updatedHistory.length > 0) {
        setCurrentHistoryId(updatedHistory[0].id);
      }
    } catch (err: any) {
      setError(err.response?.data?.detail || 'An error occurred during generation.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadHistoryItem = async (id: number) => {
    setIsLoading(true);
    setError('');
    setCurrentHistoryId(id);
    try {
      const data = await generationService.getHistoryItem(id);
      setRequirement(data.requirement);
      setResult(data.output_data); // backend HistoryResponse shape usually maps result to output_data
    } catch (err: any) {
      setError('Failed to load history item.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadAllZip = async () => {
    if (!currentHistoryId) return;
    setIsDownloadingZip(true);
    setError('');
    try {
      const blob = await generationService.downloadSpecsZip(currentHistoryId);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `specs_requirement_${currentHistoryId}.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to download ZIP file.');
    } finally {
      setIsDownloadingZip(false);
    }
  };

  if (authLoading || !isAuthenticated) {
    return <div className="min-h-screen bg-gray-900 flex items-center justify-center"><div className="w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div></div>;
  }

  const tabs = [
    { id: 'features', label: 'Features', icon: '✨' },
    { id: 'stories', label: 'User Stories', icon: '📖' },
    { id: 'api', label: 'API Endpoints', icon: '🔌' },
    { id: 'db', label: 'DB Schema', icon: '🗄️' },
    { id: 'validation', label: 'Validation', icon: '✅' },
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-white overflow-hidden">
      {/* Navbar */}
      <nav className="bg-black/60 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex justify-between items-center z-50 shadow-sm shadow-black/20">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="p-2 bg-gradient-to-br from-blue-500/20 to-indigo-500/10 rounded-xl border border-white/10 shadow-inner group-hover:scale-105 transition-transform">
            <span className="text-xl">🤖</span>
          </div>
          <h1 className="text-2xl font-display font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
            Requirements <span className="text-white font-normal">Copilot</span>
          </h1>
        </div>
        <div className="flex gap-4 items-center">
          {userName && <span className="text-sm text-gray-300">Welcome, <span className="text-blue-400 font-semibold">{userName}</span></span>}
          <button onClick={logout} className="text-sm bg-red-500/20 text-red-400 hover:bg-red-500/30 px-4 py-2 rounded-lg transition-colors">
            Logout
          </button>
        </div>
      </nav>

      {/* Grid Layout Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar History Panel */}
        <aside className="w-80 bg-black/30 border-r border-white/5 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/5">
            <h2 className="text-sm font-bold text-gray-400 tracking-wider">GENERATION HISTORY</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {history.length === 0 ? (
              <p className="text-xs text-gray-500 text-center mt-4">No past generations found.</p>
            ) : (
              history.map((h) => (
                <button
                  key={h.id}
                  onClick={() => loadHistoryItem(h.id)}
                  className="w-full text-left bg-white/5 hover:bg-white/10 transition-colors p-3 rounded-xl border border-white/5 group relative"
                >
                  <p className="text-xs text-gray-200 font-medium truncate">{h.requirement}</p>
                  <span className="text-[10px] text-gray-500 mt-1 block">{new Date(h.created_at).toLocaleDateString()}</span>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 space-y-8">
          <InputBox 
            value={requirement}
            onChange={setRequirement}
            onSubmit={handleGenerate}
            isLoading={isLoading}
          />

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl">
              {error}
            </div>
          )}

          {isLoading ? (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-2xl">
              <Skeleton />
            </div>
          ) : result && (
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 bg-black/20 pr-4">
                <div className="flex overflow-x-auto">
                  {tabs.map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap ${
                        activeTab === tab.id 
                          ? 'bg-blue-500/10 text-blue-400 border-b-2 border-blue-500' 
                          : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                      }`}
                    >
                      <span>{tab.icon}</span> {tab.label}
                    </button>
                  ))}
                </div>
                {currentHistoryId && (
                  <button
                    onClick={handleDownloadAllZip}
                    disabled={isDownloadingZip}
                    className="text-xs bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 border border-emerald-500/20 disabled:opacity-50 font-semibold shadow-inner"
                    title="Download current breakdown as ZIP"
                  >
                    {isDownloadingZip ? '...' : (
                       <>
                         <span className="text-xs">📦</span> ZIP
                       </>
                    )}
                  </button>
                )}
              </div>
              
              <div className="p-6">
                {activeTab === 'features' && <OutputSection title="Features List" icon="✨" data={result.features || result} />}
                {activeTab === 'stories' && <OutputSection title="User Stories" icon="📖" data={result.user_stories || result} />}
                {activeTab === 'api' && <OutputSection title="API Endpoints" icon="🔌" data={result.api || result} />}
                {activeTab === 'db' && <OutputSection title="Database Schema" icon="🗄️" data={result.db_schema || result} />}
                {activeTab === 'validation' && <OutputSection title="Validation & Clarifications" icon="✅" data={result.validation || result} />}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
