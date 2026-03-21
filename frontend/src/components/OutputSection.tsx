import React from 'react';

// Enhanced Visual Viewer component
export default function OutputSection({ title, icon, data }: { title: string, icon: string, data: any }) {
  if (!data) return null;

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${title.toLowerCase().replace(/\s+/g, '_')}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const renderFeatures = (features: any[]) => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {features.map((f: any) => (
        <div key={f.id} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all shadow-md">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-blue-400">{f.name}</h3>
            <span className={`text-xs px-2 py-1 rounded-md font-semibold ${f.complexity === 'high' ? 'bg-red-500/20 text-red-400' : f.complexity === 'medium' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-green-500/20 text-green-400'}`}>{f.complexity ? f.complexity.toUpperCase() : 'N/A'}</span>
          </div>
          <p className="text-gray-300 text-sm mb-3">{f.description}</p>
          <div className="space-y-2">
            {f.requirements?.length > 0 && (
              <div>
                <span className="text-xs text-gray-500 font-bold">Requirements:</span>
                <div className="flex flex-wrap gap-1 mt-1">{f.requirements.map((r: any) => <span key={r} className="bg-blue-500/10 text-blue-300 text-xs px-2 py-0.5 rounded-md">{r}</span>)}</div>
              </div>
            )}
            {f.dependencies?.length > 0 && (
              <div>
                <span className="text-xs text-gray-500 font-bold">Dependencies:</span>
                <div className="flex flex-wrap gap-1 mt-1">{f.dependencies.map((d: any) => <span key={d} className="bg-purple-500/10 text-purple-300 text-xs px-2 py-0.5 rounded-md">{d}</span>)}</div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const renderStories = (stories: any[]) => (
    <div className="space-y-4">
      {stories.map((s: any) => (
        <div key={s.id} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-all shadow-md">
          <div className="flex justify-between items-center mb-3">
            <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-md font-mono">{s.id}</span>
            <div className="flex gap-2">
              <span className={`text-xs px-2 py-1 rounded-md font-semibold ${s.priority === 'high' ? 'bg-red-500/20 text-red-400' : 'bg-gray-500/20 text-gray-400'}`}>PRIORITY: {s.priority ? s.priority.toUpperCase() : 'N/A'}</span>
            </div>
          </div>
          <p className="text-gray-200 text-base font-medium mb-3 italic">"{s.story}"</p>
          {s.acceptance_criteria?.length > 0 && (
            <div className="bg-black/20 rounded-lg p-3">
              <span className="text-xs font-bold text-gray-400">Acceptance Criteria:</span>
              <ul className="list-disc list-inside text-xs text-gray-300 space-y-1 mt-1">
                {s.acceptance_criteria.map((c: any, i: number) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderApiSpecs = (specs: any[]) => (
    <div className="space-y-6">
      {specs.map((s: any, i: number) => (
        <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-5">
          <span className="bg-blue-500/10 text-blue-400 text-xs px-2 py-1 rounded-md mb-2 inline-block font-mono">{s.feature_id}</span>
          <div className="space-y-4 mt-2">
            {s.endpoints?.map((e: any, j: number) => (
              <div key={j} className="bg-black/20 rounded-xl p-4 border border-white/5">
                <div className="flex items-center gap-2 mb-2 justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${e.method === 'GET' ? 'bg-green-500/20 text-green-400' : e.method === 'POST' ? 'bg-blue-500/20 text-blue-400' : 'bg-yellow-500/20 text-yellow-400'}`}>{e.method}</span>
                    <span className="font-mono text-sm text-gray-200">{e.path}</span>
                  </div>
                  {e.auth_required && <span className="text-[10px] bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded-md">Auth 🔒</span>}
                </div>
                <p className="text-gray-400 text-xs mb-2">{e.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const renderDbSchema = (schema: any) => (
    <div className="space-y-6">
      {schema.tables?.map((t: any, i: number) => (
        <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-5">
          <h3 className="text-lg font-bold text-purple-400 mb-1">{t.name}</h3>
          <p className="text-gray-400 text-xs mb-3">{t.description}</p>
          <div className="overflow-hidden border border-white/5 rounded-lg">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-white/5">
                <tr>
                  <th className="p-2 border-b border-white/5">Column</th>
                  <th className="p-2 border-b border-white/5">Type</th>
                  <th className="p-2 border-b border-white/5">Constraint</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {t.columns?.map((c: any, j: number) => (
                  <tr key={j} className="hover:bg-white/5">
                    <td className="p-2 font-mono text-gray-200">{c.name}</td>
                    <td className="p-2 text-gray-400">{c.type}</td>
                    <td className="p-2">
                      <div className="flex gap-1">
                        {c.primary_key && <span className="bg-yellow-500/20 text-yellow-500 font-bold px-1.5 py-0.5 rounded text-[10px]">PK</span>}
                        {c.foreign_key && <span className="bg-blue-500/20 text-blue-400 font-bold px-1.5 py-0.5 rounded text-[10px]">FK: {c.foreign_key}</span>}
                        {c.nullable === false && <span className="bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded text-[10px]">NN</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );

  const renderValidation = (v: any) => (
    <div className="space-y-6">
      <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-200">Assessment Summary</h3>
          <p className="text-gray-400 text-xs mt-1">{v.summary}</p>
        </div>
        <div className={`text-2xl font-black min-w-[56px] h-14 rounded-full flex items-center justify-center border-4 ${v.score >= 80 ? 'border-green-500 text-green-400' : v.score >= 50 ? 'border-yellow-500 text-yellow-500' : 'border-red-500 text-red-400'}`}>
          {v.score}
        </div>
      </div>
      
      {v.issues?.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-gray-400">🚨 Detected Issues ({v.issues.length})</h4>
          {v.issues.map((issue: any, i: number) => (
            <div key={i} className={`bg-white/5 border-l-4 rounded-r-xl p-4 ${issue.severity === 'critical' ? 'border-red-500 bg-red-500/5' : issue.severity === 'warning' ? 'border-yellow-500 bg-yellow-500/5' : 'border-blue-500 bg-blue-500/5'}`}>
              <div className="flex justify-between items-start">
                <span className="font-bold text-sm text-gray-200">{issue.description}</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-black/30 ml-2">{issue.severity}</span>
              </div>
              <p className="text-xs text-green-400 mt-2 font-medium">💡 Recommendation: <span className="text-gray-300 font-normal">{issue.recommendation}</span></p>
            </div>
          ))}
        </div>
      )}

      {v.edge_cases?.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-gray-400">🧠 Edge Cases to Consider</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {v.edge_cases.map((e: any, i: number) => (
              <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-4">
                <p className="text-sm text-gray-200 font-medium mb-1">"{e.scenario}"</p>
                <div className="flex flex-wrap gap-1 mb-2">
                  {e.affected_features?.map((f: any) => <span key={f} className="bg-blue-500/10 text-blue-300 text-[10px] px-1.5 py-0.5 rounded">{f}</span>)}
                </div>
                <p className="text-xs text-gray-400">Recommendation: {e.recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderContent = () => {
    if (data.features) return renderFeatures(data.features);
    if (data.user_stories) return renderStories(data.user_stories);
    if (data.api_specs) return renderApiSpecs(data.api_specs);
    if (data.db_schema) return renderDbSchema(data.db_schema);
    if (data.validation) return renderValidation(data.validation);
    
    // Default fallback to JSON stringify
    return (
      <div className="bg-black/30 rounded-xl p-4 overflow-x-auto">
        <pre className="text-sm text-gray-300 font-mono whitespace-pre-wrap">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    );
  };

  return (
    <div className="w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl mb-6">
      <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-3">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="bg-white/10 p-2 rounded-lg">{icon}</span>
          {title}
        </h2>
        <button 
          onClick={handleDownload} 
          className="flex items-center gap-1 text-xs bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 px-3 py-1.5 rounded-lg font-medium transition-colors"
        >
          ⬇️ Download JSON
        </button>
      </div>
      {renderContent()}
    </div>
  );
}
