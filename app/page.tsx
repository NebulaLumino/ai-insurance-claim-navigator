'use client';
import { useState } from 'react';

const ACCENT = { h: 200, s: 45, l: 45 };

export default function InsuranceClaimNavigator() {
  const [insuranceType, setInsuranceType] = useState('travel');
  const [incident, setIncident] = useState('');
  const [documents, setDocuments] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const accent = `hsl(${ACCENT.h}, ${ACCENT.s}%, ${ACCENT.l}%)`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ insuranceType, incident, documents }),
      });
      const data = await res.json();
      setResult(data.result || data.error || 'An error occurred.');
    } catch {
      setResult('Failed to generate. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <header className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold" style={{ color: accent }}>📋 AI Insurance Claim Navigator</h1>
        <p className="text-gray-400 text-sm mt-1">Step-by-step claim assistance</p>
      </header>
      <main className="flex-1 flex flex-col lg:flex-row gap-6 p-6 max-w-6xl mx-auto w-full">
        <form onSubmit={handleSubmit} className="lg:w-1/3 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Insurance Type</label>
            <select value={insuranceType} onChange={e => setInsuranceType(e.target.value)} className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-white/30">
              <option value="travel">✈️ Travel Insurance</option>
              <option value="medical">🏥 Medical / Health</option>
              <option value="trip-cancellation">🚫 Trip Cancellation</option>
              <option value="baggage">🧳 Baggage / Lost Luggage</option>
              <option value="flight-delay">⏰ Flight Delay</option>
              <option value="emergency-evacuation">🚑 Emergency Evacuation</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Incident Description</label>
            <textarea value={incident} onChange={e => setIncident(e.target.value)} required placeholder="Describe what happened..." rows={4} className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Available Documents (optional)</label>
            <input value={documents} onChange={e => setDocuments(e.target.value)} placeholder="e.g. receipts, photos, police report" className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30" />
          </div>
          <button type="submit" disabled={loading} style={{ backgroundColor: accent }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? 'Navigating...' : 'Navigate My Claim'}
          </button>
        </form>
        <div className="lg:w-2/3">
          {loading && (
            <div className="flex items-center justify-center h-64">
              <div className="w-8 h-8 border-2 border-white/20 border-t-current rounded-full animate-spin" style={{ color: accent }} />
            </div>
          )}
          {!loading && result && (
            <div className="bg-gray-800/30 border border-white/10 rounded-xl p-6 prose prose-invert prose-sm max-w-none overflow-auto whitespace-pre-wrap" style={{ color: '#e5e7eb' }}>
              {result}
            </div>
          )}
          {!loading && !result && (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500 border border-dashed border-white/10 rounded-xl">
              <span className="text-4xl mb-2">📋</span>
              <p>Claim guidance will appear here</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
