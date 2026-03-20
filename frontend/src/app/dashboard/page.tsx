"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { generationService } from '@/services/generation';
import InputBox from '@/components/InputBox';
import OutputSection from '@/components/OutputSection';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const [requirement, setRequirement] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState('features');
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isAuthenticated, authLoading, router]);

  const handleGenerate = async () => {
    if (!requirement.trim()) return;
    setIsLoading(true);
    setError('');
    setResult(null);
    try {
      const data = await generationService.generateSpecs(requirement);
      setResult(data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'An error occurred during generation.');
    } finally {
      setIsLoading(false);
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
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navbar */}
      <nav className="bg-black/40 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Requirements Copilot
        </h1>
        <div className="flex gap-4 items-center">
          <Link href="/history" className="text-gray-300 hover:text-white transition-colors">History</Link>
          <button onClick={logout} className="text-sm bg-red-500/20 text-red-400 hover:bg-red-500/30 px-4 py-2 rounded-lg transition-colors">
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6 space-y-8 mt-8">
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

        {result && (
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex overflow-x-auto border-b border-white/10 bg-black/20">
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
            
            <div className="p-6">
              {activeTab === 'features' && <OutputSection title="Features List" icon="✨" data={result.features} />}
              {activeTab === 'stories' && <OutputSection title="User Stories" icon="📖" data={result.user_stories} />}
              {activeTab === 'api' && <OutputSection title="API Endpoints" icon="🔌" data={result.api} />}
              {activeTab === 'db' && <OutputSection title="Database Schema" icon="🗄️" data={result.db_schema} />}
              {activeTab === 'validation' && <OutputSection title="Validation & Clarifications" icon="✅" data={result.validation} />}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
